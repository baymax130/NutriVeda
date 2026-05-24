/** JS theme tokens — charts, canvas, third-party libs */
export const theme = {
  colors: {
    background: '#0c0e10',
    backgroundElevated: '#12151a',
    surface: '#1a1e24',
    primary: '#10b981',
    primaryLight: '#34d399',
    secondary: '#f59e0b',
    secondaryLight: '#fbbf24',
    accent: '#14b8a6',
    accentLight: '#2dd4bf',
    text: '#f0f0eb',
    textMuted: '#9a9a92',
    border: 'rgba(255, 255, 255, 0.08)',
  },
  gradients: {
    primary: 'linear-gradient(135deg, #10b981, #14b8a6)',
    warm: 'linear-gradient(135deg, #f59e0b, #10b981)',
    mesh: 'linear-gradient(135deg, #34d399, #2dd4bf, #fbbf24)',
  },
  motion: {
    spring: { type: 'spring', stiffness: 380, damping: 28 },
    smooth: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

export default theme
