import type { CSSProperties } from 'react'
import { GlassPanel, SectionLabel } from 'auralith-ui'

import type { SiteContent } from '../content'
import { sectionTitleClass } from './ui'

export function StackSection({ content }: { content: SiteContent['stackSection'] }) {
  return (
    <section className="mt-12 lg:mt-16" id="tecnologias">
      <div className="mb-7 max-w-[860px]" data-reveal>
        <SectionLabel>{content.label}</SectionLabel>
        <h2 className={sectionTitleClass}>{content.title}</h2>
        <p className="mt-3 max-w-[44rem] text-[color:var(--text-soft)] max-sm:text-center">{content.intro}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {content.groups.map((group, index) => (
          <GlassPanel
            className={`spotlight flex flex-col p-4 sm:p-5 ${index === 0 || index === 5 ? 'lg:col-span-2' : ''}`}
            data-reveal
            key={group.title}
            style={{ '--k': index % 3 } as CSSProperties}
          >
            <h3 className="stack-group__title">{group.title}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li className="stack-chip" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </GlassPanel>
        ))}
      </div>
    </section>
  )
}
