import { theme } from '@/utils/theme'

export const chartTooltipStyle = {
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  borderRadius: '16px',
  color: theme.colors.text,
  boxShadow: '0 20px 40px -12px rgba(0,0,0,0.5)',
  padding: '12px 16px',
}

export const chartGridStroke = 'rgba(255,255,255,0.06)'
export const chartAxisStroke = theme.colors.textMuted
export const chartBarFill = theme.colors.primary
