import Card from '@/components/ui/Card'

export default function FeatureCard({ title, description, icon, className = '' }) {
  return (
    <Card className={`h-full ${className}`} hover glow>
      {icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 text-2xl ring-1 ring-white/10">
          {icon}
        </div>
      )}
      <h3 className="font-display text-lg font-semibold text-cream-50">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-cream-300">{description}</p>
    </Card>
  )
}
