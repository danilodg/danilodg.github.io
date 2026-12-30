import type { CSSProperties } from 'react'
import { GlassPanel, SectionLabel } from 'auralith-ui'

import type { SiteContent } from '../content'
import { sectionTitleClass } from './ui'

export function ServicesSection({ content }: { content: SiteContent['servicesSection'] }) {
  return (
    <section className="mt-12 lg:mt-16" id="servicos">
      <div className="mb-7 max-w-[860px]" data-reveal>
        <SectionLabel>{content.label}</SectionLabel>
        <h2 className={sectionTitleClass}>{content.title}</h2>
        <p className="mt-3 max-w-[44rem] text-[1.05rem] max-sm:text-center">{content.intro}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {content.groups.map((group, index) => {
          const external = group.link.url.startsWith('http')

          return (
            <GlassPanel className="spotlight flex flex-col p-4 sm:p-6" data-reveal key={group.title} style={{ '--k': index } as CSSProperties}>
              <h3 className="[font-family:Space_Grotesk,Trebuchet_MS,sans-serif] text-[1.35rem] font-bold text-[color:var(--text-main)]">{group.title}</h3>
              <ul className="mt-4 grid gap-4">
                {group.items.map((item) => (
                  <li className="flex items-start gap-3" key={item.title}>
                    <span aria-hidden="true" className="proof-dot mt-1" />
                    <div>
                      <strong className="font-semibold text-[color:var(--text-main)]">{item.title}</strong>
                      <p className="mt-0.5">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="relative z-10 mt-auto pt-6">
                <a className="card-link" href={group.link.url} {...(external ? { rel: 'noopener noreferrer', target: '_blank' } : {})}>
                  {group.link.label}
                </a>
              </div>
            </GlassPanel>
          )
        })}
      </div>
    </section>
  )
}
