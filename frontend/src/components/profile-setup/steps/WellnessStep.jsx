import { FormSelect, FormTextarea } from '@/components/ui'
import { QUALITY_LEVELS, STRESS_LEVELS, ENERGY_LEVELS } from '@/data/profileOptions'

export default function WellnessStep({ form, errors, onChange }) {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormSelect
          label="Digestion quality *"
          name="digestion_quality"
          value={form.digestion_quality}
          onChange={onChange}
          options={QUALITY_LEVELS}
          error={errors.digestion_quality}
        />
        <FormSelect
          label="Stress level *"
          name="stress_level"
          value={form.stress_level}
          onChange={onChange}
          options={STRESS_LEVELS}
          error={errors.stress_level}
        />
      </div>
      <FormSelect
        label="Energy level *"
        name="energy_level"
        value={form.energy_level}
        onChange={onChange}
        options={ENERGY_LEVELS}
        error={errors.energy_level}
      />
      <FormTextarea
        label="Health goals *"
        name="health_goals"
        value={form.health_goals}
        onChange={onChange}
        error={errors.health_goals}
        rows={4}
        placeholder="What do you want to improve? e.g. better sleep, gut health, sustained energy…"
      />
    </div>
  )
}
