import { useState } from 'react'
import { Input } from '@/components/ui'

export default function PasswordField({
  label,
  name,
  value,
  onChange,
  error,
  placeholder = '••••••••',
  showStrength = false,
  strengthSlot,
}) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="space-y-2">
      <div className="relative">
        <Input
          label={label}
          name={name}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          error={error}
          placeholder={placeholder}
          className="pr-12"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-3 top-[2.15rem] rounded-lg px-2 py-1 text-xs font-medium text-cream-300/70 transition-colors hover:bg-white/5 hover:text-emerald-400"
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>
      {showStrength && strengthSlot}
    </div>
  )
}
