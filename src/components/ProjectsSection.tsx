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
          <article
            className={`project-card group h-full ${index === 0 ? 'project-card--featured card-conic md:col-span-2' : ''}`}
            data-reveal
            key={project.title}
            style={{ '--k': index % 2 } as CSSProperties}
          >
            <GlassPanel className="spotlight flex h-full flex-col overflow-hidden p-0">
              <button className="flex flex-1 flex-col text-left" onClick={() => open(index)} type="button">
                <div className="project-card__media relative aspect-[16/9] w-full shrink-0 overflow-hidden">
                  <img
                    alt={project.title}
                    className="h-full w-full object-cover object-top transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    loading="lazy"
                    src={project.cover ?? project.image}
                  />
                  <div className="project-card__shade absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.55)] via-transparent to-transparent" />
                  <Tag className="absolute bottom-4 left-4 rounded-full border-white/20 bg-[rgba(15,16,19,0.78)] px-3 py-1.5 text-xs tracking-[0.12em] text-white">
                    {project.type}
                  </Tag>
                </div>

                <div className="project-card__text flex flex-1 flex-col p-4 pb-0 sm:p-5 sm:pb-0">
                  {index === 0 ? <p className="mb-2 text-sm font-medium text-[color:var(--accent-soft)]">{content.featuredLabel}</p> : null}
                  <h3 className={`[font-family:Space_Grotesk,Trebuchet_MS,sans-serif] font-bold text-[color:var(--text-main)] ${index === 0 ? 'text-[clamp(1.35rem,2.6vw,2rem)] leading-tight' : 'text-[1.35rem]'}`}>
                    {project.title}
                  </h3>
                  <p className="mt-3 text-[color:var(--text-soft)]">{project.summary}</p>
                  {index === 0 ? (
                    <ul className="mt-4 grid gap-2 text-[0.95rem]">
                      {project.highlights.map((highlight) => (
                        <li className="flex items-start gap-2.5" key={highlight}>
                          <span aria-hidden="true" className="proof-dot mt-0.5" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <Tag className="rounded-full border-[color:var(--chip-border)] bg-[var(--chip-bg)] px-3 py-2 text-xs tracking-[0.12em]" key={technology}>
                        {technology}
                      </Tag>
                    ))}
                  </div>
                </div>
              </button>

              <div className="card-links">
                {project.projectUrl ? (
                  <a className="card-link card-link--primary" href={project.projectUrl} rel="noopener noreferrer" target="_blank">
                    {project.projectLabel ?? content.openProjectLabel}
                    <svg aria-hidden="true" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M7 17 17 7M9 7h8v8" />
                    </svg>
                  </a>
                ) : null}
                {project.repositoryUrl ? (
                  <a className="card-link" href={project.repositoryUrl} rel="noopener noreferrer" target="_blank">
                    <svg aria-hidden="true" className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
                    </svg>
                    {content.openRepositoryLabel}
                  </a>
                ) : null}
                {project.npmUrl ? (
                  <a className="card-link" href={project.npmUrl} rel="noopener noreferrer" target="_blank">
                    <span aria-hidden="true" className="hero-stage__npm">
                      npm
                    </span>
                    {content.openNpmLabel}
                  </a>
                ) : null}
                <button className="card-link card-link--ghost ml-auto" onClick={() => open(index)} type="button">
                  {content.viewMore}
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </div>
            </GlassPanel>
          </article>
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
