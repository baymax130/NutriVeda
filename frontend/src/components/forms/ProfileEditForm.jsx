import { useState, useEffect } from 'react'
import { Button, Input, Spinner, FormSelect, FormTextarea, OptionPills } from '@/components/ui'
import {
  GENDER_OPTIONS,
  ACTIVITY_LEVELS,
  WORK_LIFESTYLES,
  FOOD_PREFERENCES,
  QUALITY_LEVELS,
  STRESS_LEVELS,
  ENERGY_LEVELS,
} from '@/data/profileOptions'
import { profileToForm, validateProfileStep } from '@/utils/profileValidation'

export default function ProfileEditForm({ profile, onSave, saving }) {
  const [form, setForm] = useState(() => profileToForm(profile))
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setForm(profileToForm(profile))
  }, [profile])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    let allErrors = {}
    for (let s = 1; s <= 4; s++) {
      allErrors = { ...allErrors, ...validateProfileStep(s, form) }
    }
    if (Object.keys(allErrors).length) {
      setErrors(allErrors)
      return
    }
    onSave?.(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <section>
        <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-emerald-400">
          Basic information
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Age" name="age" type="number" value={form.age} onChange={handleChange} error={errors.age} />
          <FormSelect label="Gender" name="gender" value={form.gender} onChange={handleChange} options={GENDER_OPTIONS} error={errors.gender} />
          <Input label="Height (cm)" name="height_cm" type="number" value={form.height_cm} onChange={handleChange} error={errors.height_cm} />
          <Input label="Weight (kg)" name="weight_kg" type="number" step="0.1" value={form.weight_kg} onChange={handleChange} error={errors.weight_kg} />
        </div>
      </section>

      <section>
        <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-emerald-400">
          Lifestyle
        </h3>
        <div className="space-y-4">
          <FormSelect label="Activity level" name="activity_level" value={form.activity_level} onChange={handleChange} options={ACTIVITY_LEVELS} error={errors.activity_level} />
          <FormSelect label="Work lifestyle" name="work_lifestyle" value={form.work_lifestyle} onChange={handleChange} options={WORK_LIFESTYLES} error={errors.work_lifestyle} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Sleep (hrs)" name="sleep_hours" type="number" step="0.5" value={form.sleep_hours} onChange={handleChange} error={errors.sleep_hours} />
            <Input label="Water (L/day)" name="water_intake_liters" type="number" step="0.1" value={form.water_intake_liters} onChange={handleChange} error={errors.water_intake_liters} />
          </div>
        </div>
      </section>

      <section>
        <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-emerald-400">
          Food preferences
        </h3>
        <div className="space-y-4">
          <OptionPills label="Food preference" name="food_preference" value={form.food_preference} options={FOOD_PREFERENCES} onChange={handleChange} error={errors.food_preference} />
          <FormTextarea label="Allergies" name="allergies" value={form.allergies} onChange={handleChange} />
          <FormTextarea label="Favorite foods" name="favorite_foods" value={form.favorite_foods} onChange={handleChange} />
          <FormTextarea label="Disliked foods" name="disliked_foods" value={form.disliked_foods} onChange={handleChange} />
        </div>
      </section>

      <section>
        <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-emerald-400">
          Wellness
        </h3>
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormSelect label="Digestion" name="digestion_quality" value={form.digestion_quality} onChange={handleChange} options={QUALITY_LEVELS} error={errors.digestion_quality} />
            <FormSelect label="Stress" name="stress_level" value={form.stress_level} onChange={handleChange} options={STRESS_LEVELS} error={errors.stress_level} />
          </div>
          <FormSelect label="Energy" name="energy_level" value={form.energy_level} onChange={handleChange} options={ENERGY_LEVELS} error={errors.energy_level} />
          <FormTextarea label="Health goals" name="health_goals" value={form.health_goals} onChange={handleChange} error={errors.health_goals} rows={3} />
        </div>
      </section>

      <Button type="submit" variant="gradient" glow disabled={saving} className="w-full sm:w-auto">
        {saving ? (
          <span className="flex items-center gap-2">
            <Spinner size="sm" /> Saving changes…
          </span>
        ) : (
          'Save profile'
        )}
      </Button>
    </form>
  )
}
