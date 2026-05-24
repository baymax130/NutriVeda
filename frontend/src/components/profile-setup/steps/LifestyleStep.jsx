import { Input, FormSelect } from '@/components/ui'
import { ACTIVITY_LEVELS, WORK_LIFESTYLES } from '@/data/profileOptions'

export default function LifestyleStep({ form, errors, onChange }) {
  return (
    <div className="space-y-5">
      <FormSelect
        label="Activity level *"
        name="activity_level"
        value={form.activity_level}
        onChange={onChange}
        options={ACTIVITY_LEVELS}
        error={errors.activity_level}
      />
      <FormSelect
        label="Work lifestyle *"
        name="work_lifestyle"
        value={form.work_lifestyle}
        onChange={onChange}
        options={WORK_LIFESTYLES}
        error={errors.work_lifestyle}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Sleep (hours/night) *"
          name="sleep_hours"
          type="number"
          min={0}
          max={24}
          step="0.5"
          value={form.sleep_hours}
          onChange={onChange}
          error={errors.sleep_hours}
          placeholder="e.g. 7.5"
        />
        <Input
          label="Water intake (L/day) *"
          name="water_intake_liters"
          type="number"
          min={0}
          max={10}
          step="0.1"
          value={form.water_intake_liters}
          onChange={onChange}
          error={errors.water_intake_liters}
          placeholder="e.g. 2.5"
        />
      </div>
    </div>
  )
}
