import type { CSSProperties } from 'react'
import { GlassPanel, SectionLabel } from 'auralith-ui'

import type { SiteContent } from '../content'
import { sectionTitleClass } from './ui'

export function ExperienceSection({ content }: { content: SiteContent['experienceSection'] }) {
  return (
    <section className="mt-12 lg:mt-16" id="experiencia">
      <div className="mb-7 max-w-[860px]" data-reveal>
        <SectionLabel>{content.label}</SectionLabel>
        <h2 className={sectionTitleClass}>{content.title}</h2>
      </div>

      <div className="grid gap-4">
        {content.items.map((job, index) => (
          <GlassPanel
            className="spotlight grid gap-5 p-4 sm:p-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:gap-8"
            data-reveal
            key={job.company}
            style={{ '--k': index } as CSSProperties}
          >
            <div>
              <p className="text-sm text-[color:var(--accent-soft)]">{job.period}</p>
              <h3 className="mt-2 [font-family:Space_Grotesk,Trebuchet_MS,sans-serif] text-[1.5rem] font-bold leading-tight text-[color:var(--text-main)]">
                {job.company}
              </h3>
              <p className="mt-1 text-[color:var(--text-soft)]">{job.role}</p>
            </div>

            <ul className="relative z-10 grid gap-5">
              {job.products.map((product) => (
                <li key={product.name}>
                  <strong className="block text-[1.05rem] text-[color:var(--text-main)]">{product.name}</strong>
                  <p className="mt-1 max-w-[44rem]">{product.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.links.map((link) => (
                      <a className="card-link" href={link.url} key={link.url} rel="noopener noreferrer" target="_blank">
                        {link.label}
                      </a>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </GlassPanel>
        ))}
      </div>
    </section>
  )
}
