import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { GlassPanel, SectionLabel, Tag } from 'auralith-ui'

import type { SiteContent } from '../content'
import { ProjectModal } from './ProjectModal'
import { sectionTitleClass } from './ui'

const closeDuration = 420

export function ProjectsSection({ content }: { content: SiteContent['projectsSection'] }) {
  const total = content.items.length
  const [displayedIndex, setDisplayedIndex] = useState<number | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const closeTimer = useRef<number | undefined>(undefined)

  function open(index: number) {
    window.clearTimeout(closeTimer.current)
    setDisplayedIndex(index)
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setIsVisible(true))
    })
  }

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  const isOpen = displayedIndex !== null

  useEffect(() => {
    if (!isOpen) return
    const { overflow, paddingRight } = document.body.style
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    return () => {
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
    }
  }, [isOpen])

  const close = useCallback(() => {
    setIsVisible(false)
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setDisplayedIndex(null), closeDuration)
  }, [])

  const navigate = useCallback(
    (direction: 1 | -1) => {
      setDisplayedIndex((current) => (current === null ? current : (current + direction + total) % total))
    },
    [total],
  )

  function jumpToContact() {
    close()
    window.setTimeout(() => {
      document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 120)
  }

  return (
    <section className="mt-12 lg:mt-16" id="projetos">
      <div className="mb-7 max-w-[860px]" data-reveal>
        <SectionLabel>{content.label}</SectionLabel>
        <h2 className={sectionTitleClass}>{content.title}</h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {content.items.map((project, index) => (
          <button
            className={`project-card group h-full text-left ${index === 0 ? 'card-conic' : ''}`}
            data-reveal
            key={project.title}
            onClick={() => open(index)}
            style={{ '--k': index % 2 } as CSSProperties}
            type="button"
          >
            <GlassPanel className="spotlight flex h-full flex-col overflow-hidden p-0">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  alt={project.title}
                  className="h-full w-full object-cover object-top transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  loading="lazy"
                  src={project.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(3,8,20,0.75)] via-transparent to-transparent" />
                <Tag className="absolute left-5 top-5 rounded-full border-white/20 bg-[rgba(8,14,30,0.62)] px-3 py-1.5 text-xs tracking-[0.12em] text-white">
                  {project.type}
                </Tag>
              </div>

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <h3 className="[font-family:Space_Grotesk,Trebuchet_MS,sans-serif] text-[1.35rem] font-bold text-[color:var(--text-main)]">
                  {project.title}
                </h3>
                <p className="mt-3 text-[color:var(--text-soft)]">{project.summary}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <Tag className="rounded-full border-[color:var(--chip-border)] bg-[var(--chip-bg)] px-3 py-2 text-xs tracking-[0.12em]" key={technology}>
                      {technology}
                    </Tag>
                  ))}
                </div>

                <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-medium text-[color:var(--accent-soft)]">
                  {content.viewMore}
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </div>
            </GlassPanel>
          </button>
        ))}
      </div>

      {displayedIndex !== null ? (
        <ProjectModal
          content={content}
          index={displayedIndex}
          onClose={close}
          onContact={jumpToContact}
          onNavigate={navigate}
          project={content.items[displayedIndex]}
          total={total}
          visible={isVisible}
        />
      ) : null}
    </section>
  )
}
