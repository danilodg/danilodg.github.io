import { useEffect } from 'react'

/**
 * Efeitos de movimento globais (inspirados na landing do zTeams):
 * - `[data-reveal]` entra com fade/blur/subida quando aparece na tela;
 * - `.spotlight` ganha um brilho radial que segue o ponteiro.
 * Sem movimento (prefers-reduced-motion ou aparelho fraco) nada é escondido.
 */
export function useMotionEffects(enabled: boolean) {
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('motion-ok', enabled)

    if (!enabled) {
      return () => root.classList.remove('motion-ok')
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    const watch = (scope: ParentNode) => {
      scope.querySelectorAll('[data-reveal]:not(.is-in)').forEach((element) => observer.observe(element))
    }

    watch(document)

    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (node.matches('[data-reveal]:not(.is-in)')) observer.observe(node)
            watch(node)
          }
        })
      }
    })
    mutations.observe(document.body, { childList: true, subtree: true })

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const target = (event.target as Element | null)?.closest<HTMLElement>('.spotlight')
      if (!target) return
      const rect = target.getBoundingClientRect()
      target.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      target.style.setProperty('--my', `${event.clientY - rect.top}px`)
    }
    document.addEventListener('pointermove', handlePointerMove, { passive: true })

    return () => {
      observer.disconnect()
      mutations.disconnect()
      document.removeEventListener('pointermove', handlePointerMove)
      root.classList.remove('motion-ok')
    }
  }, [enabled])
}
