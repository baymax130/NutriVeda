import GradientBackground from './GradientBackground'
import FloatingOrbs from './FloatingOrbs'

export default function AppShell({ children, gradient = 'mesh', orbs = true, className = '' }) {
  return (
    <div className={`relative min-h-screen ${className}`}>
      <GradientBackground variant={gradient} />
      {orbs && <FloatingOrbs />}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
