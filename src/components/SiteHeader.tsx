import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import { BriefcaseBusiness, FolderKanban, House, Mail, Monitor, MoonStar, Sparkles, SunMedium, UserRound } from 'lucide-react'
import type { Language, SiteContent } from '../content'
import { BrandMark } from './BrandMark'

type Theme = 'dark' | 'light'
type ThemeMode = Theme | 'system'

type SiteHeaderProps = {
  content: SiteContent
  effectiveTheme: Theme
  language: Language
  themeMode: ThemeMode
  onSelectLanguage: (language: Language) => void
  onSelectTheme: (themeMode: ThemeMode) => void
}

type NavItem = {
  id: string
  href?: string
  icon: ReactNode
  label: string
  onClick?: () => void
  isActive?: boolean
}

/** No celular cabem quatro itens; o resto se alcança rolando. */
const mobileSections = ['inicio', 'projetos', 'experiencia', 'contato']

function ThemeIcon({ effectiveTheme, themeMode }: Pick<SiteHeaderProps, 'effectiveTheme' | 'themeMode'>) {
  if (themeMode === 'system') {
    return <Monitor className="h-5 w-5" strokeWidth={1.8} />
  }

  if (effectiveTheme === 'dark') {
    return <MoonStar className="h-5 w-5" strokeWidth={1.8} />
  }

  return <SunMedium className="h-5 w-5" strokeWidth={1.8} />
}

function LanguageSelect({ content, language, onSelectLanguage }: Pick<SiteHeaderProps, 'content' | 'language' | 'onSelectLanguage'>) {
  return (
    <div aria-label={content.languageLabel} className="lang-switch" data-language={language} role="group">
      <span aria-hidden="true" className="lang-switch__thumb" />
      {(['pt', 'en'] as const).map((option) => (
        <button
          aria-label={option === 'pt' ? 'Português' : 'English'}
          aria-pressed={language === option}
          className="lang-switch__option"
          key={option}
          lang={option === 'pt' ? 'pt-BR' : 'en'}
          onClick={() => onSelectLanguage(option)}
          type="button"
        >
          {content.languageOptions[option]}
        </button>
      ))}
    </div>
  )
}

type MobileRailButtonProps = NavItem & {
  buttonRef?: (node: HTMLElement | null) => void
}

function RailDot({ href, icon, label, onClick, isActive = false, className = '' }: Omit<NavItem, 'id'> & { className?: string }) {
  const Component = href ? 'a' : 'button'

  return (
    <Component
      {...(href ? { href } : { type: 'button' as const })}
      aria-current={isActive ? 'page' : undefined}
      aria-label={label}
      className={`rail-dot ${className}`}
      onClick={onClick}
    >
      {icon}
      <span aria-hidden="true" className="rail-dot__label">
        {label}
      </span>
    </Component>
  )
}

function MobileRailButton({ href, icon, label, onClick, isActive = false, buttonRef }: MobileRailButtonProps) {
  const className = [
    'relative z-10 flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-[18px] px-2 py-2.5 text-[0.75rem] font-medium transition-[color,transform] duration-300 ease-out max-[420px]:px-1.5 max-[420px]:py-2 max-[360px]:gap-0.5 max-[360px]:px-1',
    isActive ? 'text-[color:var(--button-text)]' : 'text-[color:var(--text-soft)]',
  ].join(' ')

  const labelClassName = [
    'max-w-full truncate transition-all duration-300 ease-out',
    'max-[420px]:max-w-full max-[420px]:opacity-100',
  ].join(' ')

  if (href) {
    return (
      <a ref={buttonRef} aria-current={isActive ? 'page' : undefined} className={className} href={href} onClick={onClick}>
        <span>{icon}</span>
        <span className={labelClassName}>{label}</span>
      </a>
    )
  }

  return (
    <button ref={buttonRef} aria-current={isActive ? 'page' : undefined} className={className} onClick={onClick} type="button">
      <span>{icon}</span>
      <span className={labelClassName}>{label}</span>
    </button>
  )
}

export function SiteHeader({ content, effectiveTheme, language, themeMode, onSelectLanguage, onSelectTheme }: SiteHeaderProps) {
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [pendingSection, setPendingSection] = useState<string | null>(null)
  const [mobileIndicatorStyle, setMobileIndicatorStyle] = useState<{ left: number; width: number; opacity: number }>({ left: 0, width: 0, opacity: 0 })
  const mobileNavRef = useRef<HTMLElement | null>(null)
  const mobileItemRefs = useRef<Record<string, HTMLElement | null>>({})
  const pendingSectionTimeoutRef = useRef<number | null>(null)
  const pendingSectionRef = useRef<string | null>(null)

  useEffect(() => {
    return () => {
      if (pendingSectionTimeoutRef.current !== null) {
        window.clearTimeout(pendingSectionTimeoutRef.current)
      }
    }
  }, [])

  const links: NavItem[] = useMemo(() => [
    { id: 'inicio', href: '#inicio', icon: <House className="h-5 w-5" strokeWidth={1.8} />, label: content.nav.home },
    { id: 'projetos', href: '#projetos', icon: <FolderKanban className="h-5 w-5" strokeWidth={1.8} />, label: content.nav.projects },
    { id: 'experiencia', href: '#experiencia', icon: <BriefcaseBusiness className="h-5 w-5" strokeWidth={1.8} />, label: content.nav.experience },
    { id: 'sobre', href: '#sobre', icon: <UserRound className="h-5 w-5" strokeWidth={1.8} />, label: content.nav.about },
    { id: 'servicos', href: '#servicos', icon: <Sparkles className="h-5 w-5" strokeWidth={1.8} />, label: content.nav.services },
    { id: 'contato', href: '#contato', icon: <Mail className="h-5 w-5" strokeWidth={1.8} />, label: content.nav.contact },
  ], [content.nav])

  const nextThemeMode: ThemeMode = themeMode === 'system' ? 'light' : themeMode === 'light' ? 'dark' : 'system'
  const visibleSection = pendingSection ?? activeSection

  function primeSectionNavigation(sectionId: string) {
    setPendingSection(sectionId)
    pendingSectionRef.current = sectionId

    if (pendingSectionTimeoutRef.current !== null) {
      window.clearTimeout(pendingSectionTimeoutRef.current)
    }

    pendingSectionTimeoutRef.current = window.setTimeout(() => {
      pendingSectionTimeoutRef.current = null
      setPendingSection(null)
      pendingSectionRef.current = null
    }, 700)
  }

  useEffect(() => {
    const sectionIds = links.map((item) => item.id)

    const sections = sectionIds
      .map((sectionId) => document.getElementById(sectionId))
      .filter((section): section is HTMLElement => Boolean(section))

    if (sections.length === 0) {
      return
    }

    const visibility = new Map<string, number>()

    const syncActiveSection = () => {
      const scrollY = window.scrollY

      if (scrollY < 120) {
        setActiveSection('inicio')
        return
      }

      let nextSection: string | null = null
      let nextRatio = 0

      for (const sectionId of sectionIds) {
        const ratio = visibility.get(sectionId) ?? 0
        if (ratio > nextRatio) {
          nextRatio = ratio
          nextSection = sectionId
        }
      }

      if (!nextSection) {
        const viewportLine = window.innerHeight * 0.45
        for (const section of sections) {
          const rect = section.getBoundingClientRect()
          if (rect.top <= viewportLine && rect.bottom >= viewportLine) {
            nextSection = section.id
            break
          }
        }
      }

      setActiveSection(nextSection)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)

          if (pendingSectionRef.current === entry.target.id && entry.isIntersecting && entry.intersectionRatio > 0.35) {
            if (pendingSectionTimeoutRef.current !== null) {
              window.clearTimeout(pendingSectionTimeoutRef.current)
              pendingSectionTimeoutRef.current = null
            }

            setPendingSection(null)
            pendingSectionRef.current = null
          }
        })

        syncActiveSection()
      },
      {
        rootMargin: '-18% 0px -42% 0px',
        threshold: [0, 0.2, 0.35, 0.5, 0.7, 1],
      },
    )

    sections.forEach((section) => observer.observe(section))
    window.addEventListener('resize', syncActiveSection)
    window.addEventListener('scroll', syncActiveSection, { passive: true })
    syncActiveSection()

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', syncActiveSection)
      window.removeEventListener('scroll', syncActiveSection)
    }
  }, [links])

  useLayoutEffect(() => {
    let frameId: number | null = null
    let timeoutId: number | null = null

    const updateMobileIndicator = () => {
      const activeId = visibleSection
      const nav = mobileNavRef.current
      const activeItem = activeId ? mobileItemRefs.current[activeId] : null

      if (!nav || !activeItem) {
        setMobileIndicatorStyle((current) => (current.opacity === 0 ? current : { ...current, opacity: 0 }))
        return
      }

      setMobileIndicatorStyle({
        left: activeItem.offsetLeft,
        width: activeItem.offsetWidth,
        opacity: 1,
      })
    }

    const requestIndicatorUpdate = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
      }

      frameId = window.requestAnimationFrame(() => {
        frameId = null
        updateMobileIndicator()
      })
    }

    requestIndicatorUpdate()
    timeoutId = window.setTimeout(requestIndicatorUpdate, 180)
    window.addEventListener('resize', requestIndicatorUpdate)

    const resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          requestIndicatorUpdate()
        })
      : null

    if (resizeObserver) {
      if (mobileNavRef.current) {
        resizeObserver.observe(mobileNavRef.current)
      }

      Object.values(mobileItemRefs.current).forEach((item) => {
        if (item) {
          resizeObserver.observe(item)
        }
      })
    }

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
      }

      if (timeoutId !== null) {
        window.clearTimeout(timeoutId)
      }

      window.removeEventListener('resize', requestIndicatorUpdate)
      resizeObserver?.disconnect()
    }
  }, [links, visibleSection])

  return (
    <>
      <header className="hidden lg:block">
        <div className="fixed left-6 top-6 z-30 flex h-[calc(100vh-3rem)] flex-col justify-between [view-transition-name:none]">
          <RailDot href="#inicio" icon={<BrandMark className="h-7 w-7" />} label="Danilo Pontes" onClick={() => primeSectionNavigation('inicio')} />

          <nav aria-label={content.nav.menuLabel} className="flex flex-col gap-2.5">
            {links.map(({ id, ...item }) => (
              <RailDot {...item} isActive={visibleSection === id} key={id} onClick={() => primeSectionNavigation(id)} />
            ))}
          </nav>

          <RailDot
            className="rail-dot--theme"
            icon={<ThemeIcon effectiveTheme={effectiveTheme} themeMode={themeMode} />}
            label={content.themeLabels[themeMode]}
            onClick={() => onSelectTheme(nextThemeMode)}
          />
        </div>

        <div className="fixed bottom-6 right-6 z-30 [view-transition-name:none]">
          <LanguageSelect content={content} language={language} onSelectLanguage={onSelectLanguage} />
        </div>
      </header>

      <header className="lg:hidden">
        <div className="fixed top-3 z-30 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] max-w-[calc(1280px-1.5rem)] pointer-events-none">
          <div className="pointer-events-auto flex items-center justify-between gap-3 rounded-[26px] border border-[color:var(--nav-border)] bg-[var(--nav-bg)] px-3 py-2 shadow-[0_18px_46px_rgba(0,0,0,0.16)] [view-transition-name:none]">
          <a className="inline-flex min-w-0 flex-1 items-center gap-3 text-[color:var(--text-main)] no-underline" href="#inicio">
            <span aria-hidden="true" className="inline-flex h-10 w-10 shrink-0 items-center justify-center">
              <BrandMark className="h-8 w-8 drop-shadow-[0_0_12px_var(--accent-shadow)]" />
            </span>
            <span className="min-w-0 pr-1">
              <strong className="block truncate text-sm font-semibold">Danilo Pontes</strong>
              <span className="block truncate text-[0.68rem] uppercase tracking-[0.14em] text-[color:var(--text-muted)]">
                {content.hero.role}
              </span>
            </span>
          </a>

          <div className="flex shrink-0 items-center gap-2">
            <LanguageSelect content={content} language={language} onSelectLanguage={onSelectLanguage} />

            <button
              aria-label={content.themeLabels[themeMode]}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[color:var(--nav-border)] bg-[image:var(--button-gradient)] text-[color:var(--button-text)] shadow-[0_0_22px_var(--accent-shadow)]"
              onClick={() => onSelectTheme(nextThemeMode)}
              type="button"
            >
              <ThemeIcon effectiveTheme={effectiveTheme} themeMode={themeMode} />
            </button>
          </div>
        </div>
      </div>

        <nav ref={mobileNavRef} className="fixed inset-x-3 bottom-3 z-30 flex gap-2 overflow-hidden rounded-[26px] border border-[color:var(--nav-border)] bg-[var(--nav-bg)] p-2 shadow-[0_18px_46px_rgba(0,0,0,0.18)] max-[420px]:gap-1.5 max-[420px]:p-1.5 max-[360px]:gap-1 [view-transition-name:none]" aria-label={content.nav.menuLabel}>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 bottom-2 top-2 rounded-[18px] bg-[image:var(--button-gradient)] shadow-[0_0_22px_var(--accent-shadow)] transition-[transform,width,opacity] duration-300 ease-out max-[420px]:bottom-1.5 max-[420px]:top-1.5"
            style={{
              opacity: mobileIndicatorStyle.opacity,
              width: `${mobileIndicatorStyle.width}px`,
              transform: `translateX(${mobileIndicatorStyle.left}px)`,
            }}
          />
          {links.filter((item) => mobileSections.includes(item.id)).map((item) => (
            <MobileRailButton
              {...item}
              buttonRef={(node) => {
                mobileItemRefs.current[item.id] = node
              }}
              isActive={visibleSection === item.id}
              key={item.label}
              onClick={() => primeSectionNavigation(item.id)}
            />
          ))}
        </nav>
      </header>
    </>
  )
}
