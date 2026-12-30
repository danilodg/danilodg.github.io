import type { CSSProperties } from 'react'

export type Theme = 'dark' | 'light'

type Tone = {
  /** fundo da página, painel, painel elevado */
  page: string
  panel: string
  raised: string
  text: string
  soft: string
  muted: string
  /** cor base de bordas e linhas (aplicada com transparência) */
  line: string
  /** acento em texto pequeno: precisa de contraste AA sobre o painel */
  accentText: string
  accent: [string, string, string]
  shadow: string
}

const button = ['#c93f1d', '#b52a4a']
const buttonText = '#ffffff'

const tones: Record<Theme, Tone> = {
  dark: {
    page: '#141012', panel: '#1d1719', raised: '#271f22', text: '#fbf4f2', soft: '#d3c4c2', muted: '#a59492',
    line: '#ffffff', accentText: '#ff9478', accent: ['#ff9f7a', '#ff6f59', '#f0567f'], shadow: '#ff6f59',
  },
  light: {
    page: '#faf4f1', panel: '#ffffff', raised: '#fdf9f7', text: '#241a1b', soft: '#574848', muted: '#746363',
    line: '#241a1b', accentText: '#b23a1b', accent: ['#d2491f', '#c4353a', '#b02a5c'], shadow: '#ff6f59',
  },
}

function alpha(hex: string, opacity: number) {
  const value = Number.parseInt(hex.slice(1), 16)
  return `rgba(${value >> 16},${(value >> 8) & 255},${value & 255},${opacity})`
}

export function buildTheme(theme: Theme, reducedEffects: boolean): CSSProperties {
  const tone = tones[theme]
  const dark = theme === 'dark'
  const line = (opacity: number) => alpha(tone.line, opacity)
  const glow = (opacity: number) => alpha(tone.shadow, opacity)
  const drop = (y: number, blur: number, opacity: number) =>
    `0 ${y}px ${reducedEffects ? Math.round(blur / 2) : blur}px ${dark ? alpha('#000000', opacity) : alpha(tone.text, opacity / 3.5)}`

  return {
    '--page-bg': tone.page,
    // Luzes desfocadas do fundo: coral à esquerda, rosa à direita
    '--page-radial': glow(dark ? 0.24 : 0.22),
    '--page-gradient': `linear-gradient(180deg,${tone.page},${tone.page})`,
    '--grid-color': line(dark ? 0.05 : 0.06),
    '--glow-left': glow(dark ? 0.44 : 0.36),
    '--glow-right': alpha('#f0567f', dark ? 0.42 : 0.3),
    '--glow-bottom': glow(dark ? 0.32 : 0.26),
    '--glow-bottom-alt': alpha('#f0567f', dark ? 0.32 : 0.22),
    '--text-main': tone.text,
    '--text-soft': tone.soft,
    '--text-muted': tone.muted,
    '--panel-border': line(0.1),
    '--panel-bg': `linear-gradient(180deg,${alpha(tone.panel, 0.72)},${alpha(tone.panel, 0.6)})`,
    '--modal-bg': tone.panel,
    '--modal-overlay': alpha(dark ? '#000000' : tone.text, dark ? 0.72 : 0.45),
    '--panel-shadow': `inset 0 1px 0 ${alpha('#ffffff', dark ? 0.05 : 0.8)},${drop(24, 64, 0.32)}`,
    '--card-border': line(0.12),
    '--card-bg': `linear-gradient(180deg,${tone.raised},${tone.panel})`,
    '--card-shadow': `inset 0 1px 0 ${alpha('#ffffff', dark ? 0.06 : 0.9)},${drop(18, 48, 0.3)}`,
    '--chip-border': line(0.12),
    '--chip-bg': tone.raised,
    '--nav-border': line(0.1),
    '--nav-bg': tone.panel,
    '--input-border': line(0.16),
    '--input-bg': tone.raised,
    '--button-gradient': `linear-gradient(120deg,${button[0]},${button[1]})`,
    '--button-text': buttonText,
    '--button-secondary-border': line(0.18),
    '--button-secondary-bg': tone.raised,
    '--button-secondary-text': tone.text,
    '--status-success': dark ? '#6ee7b7' : '#047857',
    '--status-error': dark ? '#fda4af' : '#be123c',
    '--accent-soft': tone.accentText,
    '--accent-line': tone.accentText,
    '--accent-start': tone.accent[0],
    '--accent-mid': tone.accent[1],
    '--accent-end': tone.accent[2],
    '--accent-shadow': glow(reducedEffects ? 0.14 : dark ? 0.22 : 0.26),
    '--preview-panel-border': line(0.14),
    '--preview-panel-bg': tone.panel,
    '--preview-panel-shadow': drop(26, 64, 0.36),
    '--preview-panel-hover-shadow': drop(32, 80, 0.42),
    '--preview-inner-bg': tone.raised,
    '--preview-item-border': line(0.1),
    '--preview-item-bg': tone.raised,
    '--preview-divider': line(0.1),
  } as CSSProperties
}
