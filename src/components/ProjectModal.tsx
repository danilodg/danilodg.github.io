import { useEffect, useRef } from 'react'
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from 'react'
import { createPortal } from 'react-dom'

import type { SiteContent } from '../content'

type Project = SiteContent['projectsSection']['items'][number]

type ProjectModalProps = {
  content: SiteContent['projectsSection']
  project: Project
  index: number
  total: number
  visible: boolean
  onClose: () => void
  onNavigate: (direction: 1 | -1) => void
  onContact: () => void
}

function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, '').replace(/\?.*$/, '').replace(/\/$/, '')
}

function stagger(index: number) {
  return { '--k': index } as CSSProperties
}

function ArrowIcon({ direction }: { direction: 'left' | 'right' | 'up-right' }) {
  const path = direction === 'left' ? 'M15 6l-6 6 6 6' : direction === 'right' ? 'M9 6l6 6-6 6' : 'M7 17 17 7M9 7h8v8'
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
      <path d={path} />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
    </svg>
  )
}

/**
 * O modal vai para dentro do contêiner com `data-theme` (e não para o <body>),
 * senão perde as variáveis de cor do tema e o fundo fica transparente.
 */
function getPortalTarget() {
  return document.querySelector<HTMLElement>('[data-theme]') ?? document.body
}

export function ProjectModal({ content, project, index, total, visible, onClose, onNavigate, onContact }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus({ preventScroll: true })
    return () => previousFocus?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onNavigate(1)
      if (event.key === 'ArrowLeft') onNavigate(-1)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose, onNavigate])

  function trapFocus(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Tab' || !dialogRef.current) return
    const focusable = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    if (!focusable.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const liveUrl = project.projectUrl ?? project.npmUrl ?? project.repositoryUrl
  const titleId = 'project-modal-title'

  return createPortal(
    <div className="project-modal" data-visible={visible ? 'true' : 'false'} onClick={onClose}>
      <div
        aria-labelledby={titleId}
        aria-modal="true"
        className="project-modal__dialog"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={trapFocus}
        ref={dialogRef}
        role="dialog"
      >
        <button aria-label={content.closeModal} className="project-modal__close" onClick={onClose} ref={closeRef} type="button">
          <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="project-modal__media">
          <div className="project-modal__frame" key={`media-${project.title}`}>
            <div className="project-modal__chrome" aria-hidden="true">
              <span className="hero-stage__dots">
                <i />
                <i />
                <i />
              </span>
              {liveUrl ? <span className="project-modal__url">{displayUrl(liveUrl)}</span> : null}
            </div>
            <img alt={project.title} className="project-modal__image" decoding="async" src={project.image} />
          </div>
        </div>

        <div className="project-modal__body" key={`body-${project.title}`}>
          <div className="project-modal__scroll">
            <div className="project-modal__meta modal-in" style={stagger(0)}>
              <span className="project-modal__type">{project.type}</span>
              <span className="project-modal__count">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>

            <h3
              className="modal-in mt-4 pr-10 [font-family:Space_Grotesk,Trebuchet_MS,sans-serif] text-[clamp(1.5rem,3vw,2rem)] font-bold leading-tight text-[color:var(--text-main)]"
              id={titleId}
              style={stagger(1)}
            >
              {project.title}
            </h3>

            <p className="modal-in mt-4 text-[0.98rem] leading-relaxed text-[color:var(--text-soft)]" style={stagger(2)}>
              {project.details}
            </p>

            <div className="modal-in mt-6 flex flex-wrap gap-2" style={stagger(3)}>
              {project.projectUrl ? (
                <a className="project-modal__action project-modal__action--primary btn-shine" href={project.projectUrl} rel="noopener noreferrer" target="_blank">
                  {project.projectLabel ?? content.openProjectLabel}
                  <ArrowIcon direction="up-right" />
                </a>
              ) : null}
              {project.repositoryUrl ? (
                <a
                  className={`project-modal__action ${project.projectUrl ? '' : 'project-modal__action--primary btn-shine'}`}
                  href={project.repositoryUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <GitHubIcon />
                  {content.openRepositoryLabel}
                </a>
              ) : null}
              {project.npmUrl ? (
                <a className="project-modal__action" href={project.npmUrl} rel="noopener noreferrer" target="_blank">
                  <span className="hero-stage__npm" aria-hidden="true">
                    npm
                  </span>
                  {content.openNpmLabel}
                </a>
              ) : null}
            </div>

            <section className="modal-in mt-7" style={stagger(4)}>
              <h4 className="project-modal__heading">{content.highlightsLabel}</h4>
              <ul className="mt-3 grid gap-2.5">
                {project.highlights.map((highlight) => (
                  <li className="project-modal__highlight" key={highlight}>
                    <span aria-hidden="true" className="proof-dot" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>

            <section className="modal-in mt-7" style={stagger(5)}>
              <h4 className="project-modal__heading">{content.technologiesLabel}</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li className="project-modal__chip" key={technology}>
                    {technology}
                  </li>
                ))}
              </ul>
            </section>

          </div>

          <div className="project-modal__footer modal-in" style={stagger(6)}>
            <button className="project-modal__cta" onClick={onContact} type="button">
              {content.cta}
              <ArrowIcon direction="right" />
            </button>
            {total > 1 ? (
              <div className="flex gap-2">
                <button aria-label={content.previousLabel} className="project-modal__nav" onClick={() => onNavigate(-1)} type="button">
                  <ArrowIcon direction="left" />
                </button>
                <button aria-label={content.nextLabel} className="project-modal__nav" onClick={() => onNavigate(1)} type="button">
                  <ArrowIcon direction="right" />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>,
    getPortalTarget(),
  )
}
