import { getPasswordStrength } from '@/utils/validation'

export default function PasswordStrength({ password }) {
  const { score, label, color } = getPasswordStrength(password)
  if (!password) return null

  return (
    <div className="space-y-2">
      <div className="flex gap-1.5">
        {[1, 2, 3, 4].map((level) => (
          <div
            key={level}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              level <= score ? color : 'bg-charcoal-700'
            }`}
          />
        ))}
      </div>
      <p className="text-xs text-cream-300/80">
        Strength: <span className="font-medium text-cream-200">{label}</span>
      </p>
    </div>
  )
}
