import { Input, FormSelect } from '@/components/ui'
import { GENDER_OPTIONS } from '@/data/profileOptions'

export default function BasicInfoStep({ form, errors, onChange }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Input
        label="Age *"
        name="age"
        type="number"
        min={13}
        max={120}
        value={form.age}
        onChange={onChange}
        error={errors.age}
        placeholder="e.g. 24"
      />
      <FormSelect
        label="Gender *"
        name="gender"
        value={form.gender}
        onChange={onChange}
        options={GENDER_OPTIONS}
        error={errors.gender}
      />
      <Input
        label="Height (cm) *"
        name="height_cm"
        type="number"
        min={50}
        max={280}
        value={form.height_cm}
        onChange={onChange}
        error={errors.height_cm}
        placeholder="e.g. 170"
      />
      <Input
        label="Weight (kg) *"
        name="weight_kg"
        type="number"
        min={20}
        max={300}
        step="0.1"
        value={form.weight_kg}
        onChange={onChange}
        error={errors.weight_kg}
        placeholder="e.g. 65"
      />
    </div>
  )
}
