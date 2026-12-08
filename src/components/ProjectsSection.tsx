import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { Button, GlassPanel, SectionLabel, Tag } from 'auralith-ui'

import type { SiteContent } from '../content'
import {
  sectionTitleClass,
} from './ui'

export function ProjectsSection({ content }: { content: SiteContent['projectsSection'] }) {
  const [selectedProject, setSelectedProject] = useState<SiteContent['projectsSection']['items'][number] | null>(null)
  const [displayedProject, setDisplayedProject] = useState<SiteContent['projectsSection']['items'][number] | null>(null)
  const [isRendered, setIsRendered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (selectedProject) {
      const showTimer = window.setTimeout(() => {
        setDisplayedProject(selectedProject)
        setIsRendered(true)
      }, 0)
      const frame = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setIsVisible(true))
      })
      return () => {
        window.clearTimeout(showTimer)
        window.cancelAnimationFrame(frame)
      }
    }

    queueMicrotask(() => setIsVisible(false))
    const hideTimer = window.setTimeout(() => {
      setIsRendered(false)
      setDisplayedProject(null)
    }, 420)
    return () => window.clearTimeout(hideTimer)
  }, [selectedProject])

  useEffect(() => {
    if (!isRendered) return
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
    }
  }, [isRendered])

  useEffect(() => {
    if (!selectedProject) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProject])

  function jumpToContact() {
    const section = document.getElementById('contato')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setSelectedProject(null)
  }

  function openProject(url: string) {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      window.open(url, '_blank', 'noopener,noreferrer')
      return
    }

    window.location.assign(url)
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
            onClick={() => setSelectedProject(project)}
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

      {isRendered && displayedProject
        ? createPortal(
            <div
              aria-modal="true"
              className={`fixed inset-0 z-[120] flex items-center justify-center px-4 py-6 transition-[opacity,backdrop-filter] duration-300 ease-out sm:py-8 ${
                isVisible ? 'bg-[var(--modal-overlay)] opacity-100 backdrop-blur-[3px]' : 'bg-black/0 opacity-0 backdrop-blur-0'
              }`}
              onClick={() => setSelectedProject(null)}
              role="dialog"
            >
              <div
                className={`max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-[20px] border border-[color:var(--panel-border)] bg-[var(--modal-bg)] shadow-[var(--panel-shadow)] transition-[transform,opacity] duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isVisible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-8 scale-[0.96] opacity-0'
                }`}
                onClick={(event) => event.stopPropagation()}
              >
                <div className="grid lg:grid-cols-[1.45fr_0.85fr]">
                  <div className="relative min-h-72 bg-[var(--modal-bg)] lg:min-h-[620px]">
                    <img
                      alt={displayedProject.title}
                      className="h-full w-full object-cover"
                      src={displayedProject.image}
                    />
                    <div className="absolute inset-0 bg-[image:var(--modal-image-overlay)]" />
                    <Tag className="absolute bottom-5 left-5 rounded-full border-white/20 bg-[var(--modal-tag-bg)] px-3 py-1.5 text-xs tracking-[0.12em] text-white">
                      {displayedProject.type}
                    </Tag>
                  </div>

                  <div className="flex max-h-[92vh] flex-col overflow-y-auto bg-[var(--modal-bg)] p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <SectionLabel>{content.featuredLabel}</SectionLabel>
                    <h3 className="mt-4 [font-family:Space_Grotesk,Trebuchet_MS,sans-serif] text-[1.75rem] font-bold leading-tight text-[color:var(--text-main)]">
                      {displayedProject.title}
                    </h3>
                  </div>

                  <button
                    aria-label={content.closeModal}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[color:var(--chip-border)] bg-[var(--chip-bg)] text-[color:var(--text-main)] transition hover:-translate-y-0.5 hover:border-[color:var(--accent-line)] hover:text-[color:var(--accent-soft)]"
                    onClick={() => setSelectedProject(null)}
                    type="button"
                  >
                    <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" viewBox="0 0 24 24">
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                </div>

                <p className="mt-5 text-[color:var(--text-soft)]">{displayedProject.details}</p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {displayedProject.technologies.map((technology) => (
                    <Tag className="rounded-full border-[color:var(--chip-border)] bg-[var(--chip-bg)] px-3 py-2 text-xs tracking-[0.12em]" key={technology}>
                      {technology}
                    </Tag>
                  ))}
                </div>

                <div className="mt-8 space-y-3">
                  {displayedProject.highlights.map((highlight) => (
                    <div className="flex items-start gap-3" key={highlight}>
                      <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[linear-gradient(135deg,var(--accent-start),var(--accent-end))] shadow-[0_0_16px_var(--accent-shadow)]" />
                      <p className="text-sm text-[color:var(--text-soft)]">{highlight}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  {displayedProject.projectUrl ? (
                    <Button onClick={() => displayedProject.projectUrl && openProject(displayedProject.projectUrl)} type="button">
                      {displayedProject.projectLabel ?? content.openProjectLabel}
                    </Button>
                  ) : null}

                  {displayedProject.repositoryUrl ? (
                    <Button onClick={() => displayedProject.repositoryUrl && openProject(displayedProject.repositoryUrl)} type="button" variant="secondary">
                      {content.openRepositoryLabel}
                    </Button>
                  ) : null}

                  {displayedProject.npmUrl ? (
                    <Button onClick={() => displayedProject.npmUrl && openProject(displayedProject.npmUrl)} type="button" variant="secondary">
                      {content.openNpmLabel}
                    </Button>
                  ) : null}

                  <Button onClick={jumpToContact} type="button" variant="secondary">
                    {content.cta}
                  </Button>
                </div>
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  )
}
