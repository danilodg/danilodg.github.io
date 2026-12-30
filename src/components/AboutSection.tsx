import type { ReactNode } from 'react'
import { GlassPanel, SectionLabel } from 'auralith-ui'

import type { SiteContent } from '../content'
import { sectionTitleClass } from './ui'

export function AboutSection({ content, children }: { content: SiteContent['about']; children?: ReactNode }) {
  return (
    <section className="mt-12 lg:mt-16" id="sobre">
      <GlassPanel className="spotlight grid gap-6 p-4 sm:p-6 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:items-center md:gap-10 lg:p-8" data-reveal>
        <img
          alt={content.photoAlt}
          className="aspect-square w-full max-w-[17rem] rounded-[20px] object-cover max-md:mx-auto"
          height={460}
          loading="lazy"
          src={`${import.meta.env.BASE_URL}avatar-danilo.jpg`}
          width={460}
        />

        <div>
          <SectionLabel>{content.label}</SectionLabel>
          <h2 className={sectionTitleClass}>{content.title}</h2>
          <div className="mt-4 grid max-w-[46rem] gap-3 text-[1.05rem] leading-relaxed">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-6 grid gap-4 border-t border-[color:var(--panel-border)] pt-5 sm:grid-cols-3">
            {content.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-[color:var(--text-muted)]">{fact.label}</dt>
                <dd className="mt-0.5 font-medium text-[color:var(--text-main)]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </GlassPanel>

      {children}
    </section>
  )
}
