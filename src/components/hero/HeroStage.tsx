import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react'

import type { SiteContent } from '../../content'

type StageProject = {
  title: string
  image: string
  url: string
}

type StageData = {
  repos: number
  followers: number
  npmVersion: string
  npmDownloads: number | null
}

const githubUsername = 'danilodg'
const npmPackage = 'auralith-ui'
const slideInterval = 4200

const fallbackData: StageData = { repos: 13, followers: 7, npmVersion: '1.9.0', npmDownloads: null }

function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, '').replace(/\?.*$/, '').replace(/\/$/, '')
}

export function HeroStage({
  content,
  projects,
  animate,
}: {
  content: SiteContent['stage']
  projects: SiteContent['projectsSection']['items']
  animate: boolean
}) {
  const slides: StageProject[] = projects
    .filter((project) => project.projectUrl || project.npmUrl || project.repositoryUrl)
    .slice(0, 3)
    .map((project) => ({
      title: project.title,
      image: project.image,
      url: displayUrl(project.projectUrl ?? project.npmUrl ?? project.repositoryUrl ?? ''),
    }))

  const [active, setActive] = useState(0)
  const [data, setData] = useState<StageData>(fallbackData)
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!animate || slides.length < 2) return
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), slideInterval)
    return () => window.clearInterval(timer)
  }, [animate, slides.length])

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    async function load() {
      const [profile, npm, downloads] = await Promise.allSettled([
        fetch(`https://api.github.com/users/${githubUsername}`, { signal }).then((response) => (response.ok ? response.json() : null)),
        fetch(`https://registry.npmjs.org/${npmPackage}/latest`, { signal }).then((response) => (response.ok ? response.json() : null)),
        fetch(`https://api.npmjs.org/downloads/point/last-month/${npmPackage}`, { signal }).then((response) =>
          response.ok ? response.json() : null,
        ),
      ])

      setData((current) => ({
        repos: profile.status === 'fulfilled' && profile.value?.public_repos != null ? profile.value.public_repos : current.repos,
        followers: profile.status === 'fulfilled' && profile.value?.followers != null ? profile.value.followers : current.followers,
        npmVersion: npm.status === 'fulfilled' && npm.value?.version ? npm.value.version : current.npmVersion,
        npmDownloads:
          downloads.status === 'fulfilled' && typeof downloads.value?.downloads === 'number' ? downloads.value.downloads : current.npmDownloads,
      }))
    }

    load().catch(() => undefined)
    return () => controller.abort()
  }, [])

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!animate || event.pointerType !== 'mouse' || !stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    stageRef.current.style.setProperty('--tilt-x', `${(-y * 7).toFixed(2)}deg`)
    stageRef.current.style.setProperty('--tilt-y', `${(x * 9).toFixed(2)}deg`)
  }

  function handlePointerLeave() {
    stageRef.current?.style.removeProperty('--tilt-x')
    stageRef.current?.style.removeProperty('--tilt-y')
  }

  const current = slides[active] ?? slides[0]

  return (
    <div
      className="hero-stage"
      data-animate={animate ? 'true' : 'false'}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      ref={stageRef}
    >
      <div aria-hidden="true" className="hero-stage__halo" />

      <div className="hero-stage__scene">
        <figure className="hero-stage__window">
          <div className="hero-stage__chrome">
            <span className="hero-stage__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="hero-stage__url">
              <span className="hero-stage__live" aria-hidden="true" />
              <span className="truncate">{current?.url}</span>
            </span>
            <span className="hero-stage__badge">{content.liveLabel}</span>
          </div>

          <div className="hero-stage__screen">
            {slides.map((slide, index) => (
              <img
                alt={index === active ? slide.title : ''}
                aria-hidden={index !== active}
                className="hero-stage__shot"
                data-active={index === active ? 'true' : 'false'}
                decoding="async"
                fetchPriority={index === 0 ? 'high' : 'low'}
                key={slide.title}
                loading={index === 0 ? 'eager' : 'lazy'}
                src={slide.image}
              />
            ))}
          </div>

          <figcaption className="hero-stage__caption">
            <span className="hero-stage__caption-label">{content.browserLabel}</span>
            <span className="hero-stage__progress" aria-hidden="true">
              {slides.map((slide, index) => (
                <span
                  className="hero-stage__step"
                  data-active={index === active ? 'true' : 'false'}
                  key={slide.title}
                  style={{ '--slide-ms': `${slideInterval}ms` } as CSSProperties}
                />
              ))}
            </span>
          </figcaption>
        </figure>

        <a
          className="hero-stage__float hero-stage__float--github"
          href={`https://github.com/${githubUsername}`}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="hero-stage__float-head">
            <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
            </svg>
            {content.githubLabel}
            <span className="hero-stage__muted">@{githubUsername}</span>
          </span>
          <span className="hero-stage__stats">
            <span>
              <strong>{data.repos}</strong>
              {content.repos}
            </span>
            <span>
              <strong>{data.followers}</strong>
              {content.followers}
            </span>
          </span>
        </a>

        <a
          className="hero-stage__float hero-stage__float--npm"
          href={`https://www.npmjs.com/package/${npmPackage}`}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="hero-stage__float-head">
            <span className="hero-stage__npm" aria-hidden="true">
              npm
            </span>
            {content.npmLabel}
          </span>
          <code className="hero-stage__pkg">{npmPackage}</code>
          <span className="hero-stage__stats">
            <span>
              <strong>v{data.npmVersion}</strong>
              {content.version}
            </span>
            {data.npmDownloads != null ? (
              <span>
                <strong>{data.npmDownloads}</strong>
                {content.downloads}
              </span>
            ) : null}
          </span>
        </a>

        <div aria-hidden="true" className="hero-stage__float hero-stage__float--term">
          <span className="hero-stage__prompt">$</span> npx create-auralith-app
          <span className="hero-stage__caret" />
        </div>
      </div>
    </div>
  )
}
