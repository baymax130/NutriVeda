export default function GradientBackground({ variant = 'mesh', className = '' }) {
  const variants = {
    mesh: 'bg-gradient-mesh',
    animated: 'bg-gradient-animated',
    solid: 'bg-charcoal-950',
  }

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 ${variants[variant] || variants.mesh} ${className}`}
      aria-hidden
    />
  )
}
