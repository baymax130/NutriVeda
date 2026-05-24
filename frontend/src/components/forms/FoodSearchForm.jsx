import { Input } from '@/components/ui'

export default function FoodSearchForm({ value, onChange, placeholder = 'Search foods…' }) {
  return (
    <Input
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Search foods"
    />
  )
}
