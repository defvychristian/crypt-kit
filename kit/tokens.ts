/**
 * Crypt Kit — design tokens.
 * One source of truth for every colour, radius and shadow in the kit.
 * Both apps import these tokens; no app hard-codes a colour.
 */
export const tokens = {
  color: {
    bg: '#0a0a12',
    bgSoft: '#0e0e1a',
    panel: '#14101f',
    panel2: '#1c1530',
    line: '#2c2350',
    text: '#f2f0ff',
    muted: '#9b96b3',
    accent: '#a6ff00',
    accentDim: '#7cc400',
    amber: '#ffb020',
    danger: '#ff4d5e',
    purple: '#8b5cf6',
    ghostWhite: '#f4f4ff',
    ghostPink: '#ff8fa3',
    ghostAmber: '#ffc95e',
    ghostBlue: '#8fd0ff',
  },
  radius: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    pill: '999px',
  },
  shadow: {
    glow: '0 0 24px rgba(166, 255, 0, 0.25)',
    card: '0 8px 30px rgba(0, 0, 0, 0.45)',
  },
  font: {
    body: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    display: "Georgia, 'Times New Roman', serif",
  },
} as const

export type TokenColor = keyof typeof tokens.color
