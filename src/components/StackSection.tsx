import type { CSSProperties } from 'react'
import { GlassPanel } from 'auralith-ui'

import type { SiteContent } from '../content'

export function StackSection({ content }: { content: SiteContent['stackSection'] }) {
  return (
    <div className="mt-8 lg:mt-10" id="tecnologias">
      <div className="mb-5" data-reveal>
        <h3 className="[font-family:Space_Grotesk,Trebuchet_MS,sans-serif] text-[1.5rem] font-bold text-[color:var(--text-main)] max-sm:text-center">{content.title}</h3>
        <p className="mt-1 max-sm:text-center">{content.intro}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {content.groups.map((group, index) => (
          <GlassPanel className="spotlight flex flex-col p-4 sm:p-5" data-reveal key={group.title} style={{ '--k': index % 3 } as CSSProperties}>
            <h4 className="text-[1.1rem] font-semibold text-[color:var(--text-main)]">{group.title}</h4>
            <p className="mt-1 text-[0.95rem]">{group.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.main.map((item) => (
                <li className="stack-chip" key={item}>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-4 text-sm text-[color:var(--text-muted)]">
              {content.alsoLabel}: {group.also.join(', ')}.
            </p>
          </GlassPanel>
        ))}
      </div>
    </div>
  )
}
