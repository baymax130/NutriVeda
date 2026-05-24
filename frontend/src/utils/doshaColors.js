export const doshaColorMap = {
  Vata: {
    gradient: 'from-sky-400/30 to-indigo-500/20',
    border: 'border-sky-400/30',
    accent: 'text-sky-300',
    glow: 'shadow-sky-500/15',
    badge: 'bg-sky-500/20 text-sky-200',
  },
  Pitta: {
    gradient: 'from-orange-400/30 to-red-500/20',
    border: 'border-orange-400/30',
    accent: 'text-orange-300',
    glow: 'shadow-orange-500/15',
    badge: 'bg-orange-500/20 text-orange-200',
  },
  Kapha: {
    gradient: 'from-emerald-400/30 to-teal-500/20',
    border: 'border-emerald-400/30',
    accent: 'text-emerald-300',
    glow: 'shadow-emerald-500/15',
    badge: 'bg-emerald-500/20 text-emerald-200',
  },
}

export function getDoshaColors(doshaType = '') {
  const dominant = doshaType.split('-')[0]
  return doshaColorMap[dominant] || doshaColorMap.Vata
}
