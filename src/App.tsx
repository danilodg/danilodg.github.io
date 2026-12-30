import { useEffect, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'

import { siteContent, type Language } from './content'
import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { ExperienceSection } from './components/ExperienceSection'
import { HeroSection } from './components/HeroSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ServicesSection } from './components/ServicesSection'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { StackSection } from './components/StackSection'
import { useMotionEffects } from './motion'
import { buildTheme, type Theme } from './theme'

type ThemeMode = Theme | 'system'

type DocumentWithTransition = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> }
}

type NavigatorWithHints = Navigator & {
  deviceMemory?: number
  connection?: {
    saveData?: boolean
  }
}

const themeStorageKey = 'theme-mode'
const gaMeasurementId = 'G-DQHCX4M98M'

function trackPageView() {
  if (!gaMeasurementId || typeof window.gtag !== 'function') {
    return
  }

  window.gtag('event', 'page_view', {
    send_to: gaMeasurementId,
    page_location: window.location.href,
    page_path: `${window.location.pathname}${window.location.search}${window.location.hash}`,
  })
}

function getLanguageFromUrl(url: URL): Language | null {
  const queryLanguage = url.searchParams.get('lang')
  if (queryLanguage === 'pt' || queryLanguage === 'en') {
    return queryLanguage
  }

  const pathLanguage = url.pathname.split('/').filter(Boolean)[0]
  if (pathLanguage === 'pt' || pathLanguage === 'en') {
    return pathLanguage
  }

  return null
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'pt'
  }

  const languageFromUrl = getLanguageFromUrl(new URL(window.location.href))
  if (languageFromUrl) {
    return languageFromUrl
  }

  return window.navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

function buildLanguageUrl(language: Language) {
  const url = new URL(window.location.href)
  url.searchParams.set('lang', language)
  return `${url.pathname}${url.search}${url.hash}`
}

function getSystemTheme(): Theme {
  if (typeof window === 'undefined') {
    return 'dark'
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getInitialThemeMode(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'system'
  }

  const storedThemeMode = window.localStorage.getItem(themeStorageKey)
  if (storedThemeMode === 'dark' || storedThemeMode === 'light' || storedThemeMode === 'system') {
    return storedThemeMode
  }

  return 'system'
}

function getInitialReducedEffects() {
  if (typeof window === 'undefined') {
    return false
  }

  const navigatorWithHints = window.navigator as NavigatorWithHints
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const lowMemory = typeof navigatorWithHints.deviceMemory === 'number' && navigatorWithHints.deviceMemory <= 4
  const lowCpu = typeof window.navigator.hardwareConcurrency === 'number' && window.navigator.hardwareConcurrency <= 4
  const saveData = navigatorWithHints.connection?.saveData === true

  return prefersReducedMotion || lowMemory || lowCpu || saveData
}

function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)
  const [themeMode, setThemeMode] = useState<ThemeMode>(getInitialThemeMode)
  const [systemTheme, setSystemTheme] = useState<Theme>(getSystemTheme)
  const [reducedEffects, setReducedEffects] = useState(getInitialReducedEffects)

  const theme = themeMode === 'system' ? systemTheme : themeMode
  useMotionEffects(!reducedEffects)
  const content = useMemo(() => siteContent[language], [language])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const handleChange = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? 'dark' : 'light')
    }

    mediaQuery.addEventListener('change', handleChange)

    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = () => setReducedEffects(getInitialReducedEffects())

    mediaQuery.addEventListener('change', handleChange)

    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (themeMode === 'system') {
      window.localStorage.removeItem(themeStorageKey)
      return
    }

    window.localStorage.setItem(themeStorageKey, themeMode)
  }, [themeMode])

  useEffect(() => {
    document.documentElement.style.colorScheme = theme
  }, [theme])

  useEffect(() => {
    const syncLanguageFromUrl = () => {
      const nextLanguage = getLanguageFromUrl(new URL(window.location.href))
      if (nextLanguage) {
        setLanguage(nextLanguage)
      }

      trackPageView()
    }

    window.addEventListener('popstate', syncLanguageFromUrl)
    window.addEventListener('hashchange', syncLanguageFromUrl)

    trackPageView()

    return () => {
      window.removeEventListener('popstate', syncLanguageFromUrl)
      window.removeEventListener('hashchange', syncLanguageFromUrl)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    document.title = content.meta.title

    const nextUrl = buildLanguageUrl(language)
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`

    if (currentUrl !== nextUrl) {
      window.history.replaceState({}, '', nextUrl)
    }

    trackPageView()
  }, [content.meta.title, language])

  const themeStyle = useMemo(() => buildTheme(theme, reducedEffects), [theme, reducedEffects])

  function handleThemeChange(nextThemeMode: ThemeMode) {
    if (nextThemeMode === themeMode) {
      return
    }

    const canAnimate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const documentWithTransition = document as DocumentWithTransition

    if (canAnimate && documentWithTransition.startViewTransition) {
      // Durante a troca o navegador cobre a página e o botão perde o mouse: este sinal o mantém aberto.
      const root = document.documentElement
      root.dataset.themeChanging = 'true'
      const release = () => window.setTimeout(() => delete root.dataset.themeChanging, 150)
      documentWithTransition
        .startViewTransition(() => flushSync(() => setThemeMode(nextThemeMode)))
        .finished.then(release, release)
      return
    }

    setThemeMode(nextThemeMode)
  }

  function handleLanguageChange(nextLanguage: Language) {
    if (nextLanguage === language) {
      return
    }

    setLanguage(nextLanguage)
    window.history.pushState({}, '', buildLanguageUrl(nextLanguage))
  }

  return (
    <div
      className="relative min-h-screen bg-[var(--page-bg)] text-[color:var(--text-soft)] [font-family:Outfit,Segoe_UI,sans-serif]"
      data-theme={theme}
      data-theme-mode={themeMode}
      data-performance={reducedEffects ? 'reduced' : 'default'}
      style={themeStyle}
    >
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_0%,var(--page-radial),transparent_40%),var(--page-gradient)]" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(var(--grid-color)_1px,transparent_1px),linear-gradient(90deg,var(--grid-color)_1px,transparent_1px)] bg-[size:72px_72px] opacity-25 [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.45),transparent_92%)]" />
      {reducedEffects ? (
        <>
          <div className="pointer-events-none fixed -left-[10rem] top-[-6rem] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,var(--glow-left),transparent_72%)] opacity-50" />
          <div className="pointer-events-none fixed right-[-8rem] top-[3rem] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,var(--glow-right),transparent_74%)] opacity-36" />
          <div className="pointer-events-none fixed bottom-[-10rem] left-1/2 h-[20rem] w-[38rem] max-w-[110vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,var(--glow-bottom),transparent_76%)] opacity-34" />
        </>
      ) : (
        <>
          <div className="pointer-events-none fixed -left-[14rem] top-[-8rem] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,var(--glow-left),transparent_68%)] opacity-70" />
          <div className="pointer-events-none fixed right-[-10rem] top-[4rem] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,var(--glow-right),transparent_70%)] opacity-55" />
          <div className="pointer-events-none fixed bottom-[-12rem] left-1/2 h-[30rem] w-[54rem] max-w-[120vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,var(--glow-bottom),transparent_72%)] opacity-55" />
          <div className="pointer-events-none fixed bottom-[-8rem] left-[-6rem] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,var(--glow-bottom-alt),transparent_70%)] opacity-45" />
        </>
      )}

      <div className="relative z-10 mx-auto max-w-[1280px] px-3 pt-[80px] pb-24 sm:px-4 lg:px-6 lg:pt-5 lg:pb-6 lg:pl-24">
        <SiteHeader
          content={content}
          effectiveTheme={theme}
          language={language}
          onSelectLanguage={handleLanguageChange}
          themeMode={themeMode}
          onSelectTheme={handleThemeChange}
        />

        <main>
          <HeroSection content={content} language={language} reducedEffects={reducedEffects} />
          <ProjectsSection content={content.projectsSection} />
          <ExperienceSection content={content.experienceSection} />
          <AboutSection content={content.about}>
            <StackSection content={content.stackSection} />
          </AboutSection>
          <ServicesSection content={content.servicesSection} />
          <ContactSection content={content.contact} />
        </main>

        <SiteFooter content={content.footer} />
      </div>
    </div>
  )
}

export default App
