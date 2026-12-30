import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { Button, GlassPanel } from 'auralith-ui'

import type { Language, SiteContent } from '../content'
import { technologies } from '../content'
import { buildWhatsAppUrl } from '../contact'
import { WhatsAppIcon } from './icons'
import { HeroStage } from './hero/HeroStage'

type HeroSectionProps = {
  content: SiteContent
  language: Language
  reducedEffects?: boolean
}

const rotateInterval = 2600

function stagger(index: number) {
  return { '--k': index } as CSSProperties
}

export function HeroSection({ content, language, reducedEffects = false }: HeroSectionProps) {
  const { hero } = content
  const [wordIndex, setWordIndex] = useState(0)
  const animate = !reducedEffects

  useEffect(() => {
    if (!animate) return
    const timer = window.setInterval(() => setWordIndex((current) => (current + 1) % hero.rotatingWords.length), rotateInterval)
    return () => window.clearInterval(timer)
  }, [animate, hero.rotatingWords.length])

  function jumpTo(sectionId: string) {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const nameWords = 'Danilo Pontes'.split(' ')
  const currentWord = hero.rotatingWords[wordIndex % hero.rotatingWords.length]

  return (
    <section className="relative" id="inicio">
      <GlassPanel className="relative z-10 overflow-hidden p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:items-center lg:gap-8">
          <div className="relative z-10 max-sm:text-center lg:pt-14">
            <span className="hero-badge hero-in" style={stagger(0)}>
              <span aria-hidden="true" className="hero-badge__dot" />
              {hero.badge}
            </span>

            <h1 className="mt-5 [font-family:Space_Grotesk,Trebuchet_MS,sans-serif] text-[clamp(2.4rem,9vw,5rem)] font-bold leading-[0.96] tracking-[-0.03em] text-[color:var(--text-main)]">
              {nameWords.map((word, index) => (
                <span className="word-in" key={word} style={stagger(index)}>
                  {word}
                  {index < nameWords.length - 1 ? ' ' : ''}
                </span>
              ))}
            </h1>

            <p className="hero-in mt-3 text-[clamp(1.15rem,4.6vw,1.7rem)] font-medium text-[color:var(--text-main)]" style={stagger(1)}>
              {hero.role}
            </p>

            <p
              aria-live="off"
              className="hero-in mt-2 [font-family:Space_Grotesk,Trebuchet_MS,sans-serif] text-[clamp(1.35rem,5.4vw,2.2rem)] font-bold leading-tight text-[color:var(--text-main)]"
              style={stagger(2)}
            >
              <span className="sr-only">
                {hero.rotatingPrefix} {hero.rotatingWords.join(', ')}
              </span>
              <span aria-hidden="true" className="rotating-lines">
                {hero.rotatingWords.map((word) => (
                  <span data-active={word === currentWord ? 'true' : 'false'} key={word}>
                    {hero.rotatingPrefix} <span className="rotating-word">{word}</span>
                  </span>
                ))}
              </span>
            </p>

            <p className="hero-in mt-4 max-w-[36rem] text-base text-[color:var(--text-soft)] max-sm:mx-auto sm:text-[1.05rem]" style={stagger(3)}>
              {hero.description}
            </p>

            <div className="hero-in mt-7 flex flex-wrap gap-3 max-sm:justify-center" style={stagger(4)}>
              <Button className="btn-shine" onClick={() => jumpTo('projetos')} type="button">
                {hero.primaryCta} <span aria-hidden="true">→</span>
              </Button>
              <Button
                className="[&>span]:inline-flex [&>span]:items-center [&>span]:gap-2"
                onClick={() => window.open(buildWhatsAppUrl(content.contact.whatsappMessage), '_blank', 'noopener,noreferrer')}
                type="button"
                variant="secondary"
              >
                <WhatsAppIcon />
                {hero.secondaryCta}
              </Button>
              <Button
                onClick={() => window.open(`https://danilodg.github.io/auralith-ui/?lang=${language}`, '_blank', 'noopener,noreferrer')}
                type="button"
                variant="secondary"
              >
                Auralith UI Docs
              </Button>
            </div>

            <ul className="hero-in mt-7 grid gap-2 text-sm text-[color:var(--text-soft)] max-sm:justify-items-center sm:text-[0.95rem]" style={stagger(5)}>
              {hero.proof.map((item) => (
                <li className="flex items-center gap-2.5" key={item}>
                  <span aria-hidden="true" className="proof-dot" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-visual min-w-0">
            <HeroStage animate={animate} content={content.stage} projects={content.projectsSection.items} />
          </div>
        </div>

        <div className="marquee hero-in mt-10" style={stagger(6)}>
          <ul aria-label={hero.technologiesAriaLabel} className="marquee__track" data-paused={animate ? 'false' : 'true'}>
            {[...technologies, ...technologies].map((technology, index) => (
              <li
                aria-hidden={index >= technologies.length}
                className="rounded-full border border-[color:var(--chip-border)] bg-[var(--chip-bg)] px-4 py-2 text-sm whitespace-nowrap text-[color:var(--text-soft)]"
                key={`${technology}-${index}`}
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>
      </GlassPanel>
    </section>
  )
}
