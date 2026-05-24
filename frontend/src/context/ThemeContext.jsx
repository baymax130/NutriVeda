import { createContext, useContext, useEffect, useMemo } from 'react'
import { theme } from '@/utils/theme'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--nv-primary', theme.colors.primary)
    root.style.setProperty('--nv-secondary', theme.colors.secondary)
    root.style.setProperty('--nv-accent', theme.colors.accent)
    root.classList.add('dark')
  }, [])

  const value = useMemo(() => ({ theme, mode: 'dark' }), [])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  return context
}
