import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button, FormSelect, FormTextarea } from '@/components/ui'
import { WellnessChipGroup } from '@/components/wellness'
import {
  WATER_INTAKE_OPTIONS,
  QUANTITY_OPTIONS,
  DIGESTION_OPTIONS,
  MOOD_OPTIONS,
  ENERGY_OPTIONS,
  STRESS_OPTIONS,
  WELLNESS_FORM_DEFAULTS,
} from '@/data/wellnessFields'
import { validateMealLogForm } from '@/utils/mealLogValidation'

const MEAL_TYPES = [
  { value: 'breakfast', label: 'Breakfast', icon: '🌅' },
  { value: 'lunch', label: 'Lunch', icon: '☀️' },
  { value: 'dinner', label: 'Dinner', icon: '🌙' },
  { value: 'snack', label: 'Snack', icon: '🍃' },
]

function defaultMealTime() {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 16)
}

export default function MealLogForm({ onSubmit, submitting }) {
  const [form, setForm] = useState({
    ...WELLNESS_FORM_DEFAULTS,
    meal_time: defaultMealTime(),
  })
  const [errors, setErrors] = useState({})

  const set = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((e) => ({ ...e, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateMealLogForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onSubmit({
      ...form,
      meal_time: new Date(form.meal_time).toISOString(),
    })
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="glass-panel space-y-8 p-6 sm:p-8"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="border-b border-white/5 pb-6">
        <h3 className="font-display text-lg font-semibold text-cream-50">Meal details</h3>
        <p className="mt-1 text-sm text-cream-400">What did you eat and when?</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormSelect
          label="Meal type"
          name="meal_type"
          value={form.meal_type}
          onChange={(e) => set('meal_type', e.target.value)}
          options={MEAL_TYPES.map(({ value, label }) => ({ value, label }))}
        />
        <div className="space-y-2">
          <label className="block text-sm font-medium text-cream-200">Meal timing</label>
          <input
            type="datetime-local"
            value={form.meal_time}
            onChange={(e) => set('meal_time', e.target.value)}
            className="w-full rounded-2xl border border-white/[0.08] bg-charcoal-800/60 px-4 py-3 text-cream-50 focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>
      </div>

      <FormTextarea
        label="Foods consumed"
        name="foods"
        value={form.foods}
        onChange={(e) => set('foods', e.target.value)}
        placeholder="e.g. kitchari, ghee, ginger tea, cucumber"
        rows={3}
        error={errors.foods}
      />

      <div className="space-y-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 sm:p-6">
        <div>
          <h3 className="font-display text-lg font-semibold text-cream-50">Portion & hydration</h3>
          <p className="mt-1 text-sm text-cream-400">Structured signals for Ayurvedic scoring</p>
        </div>

        <WellnessChipGroup
          label="Portion size"
          hint="⅓ stomach rule — medium is often ideal"
          name="quantity"
          value={form.quantity}
          onChange={(v) => set('quantity', v)}
          options={QUANTITY_OPTIONS}
          columns={2}
        />
        {errors.quantity && <p className="text-sm text-red-400">{errors.quantity}</p>}

        <WellnessChipGroup
          label="Water intake"
          hint="Fluids consumed with or around this meal"
          name="water_intake"
          value={form.water_intake}
          onChange={(v) => set('water_intake', v)}
          options={WATER_INTAKE_OPTIONS}
          columns={2}
        />
        {errors.water_intake && <p className="text-sm text-red-400">{errors.water_intake}</p>}
      </div>

      <div className="space-y-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 sm:p-6">
        <div>
          <h3 className="font-display text-lg font-semibold text-cream-50">How do you feel?</h3>
          <p className="mt-1 text-sm text-cream-400">Post-meal mind-body feedback</p>
        </div>

        <WellnessChipGroup
          label="Mood after meal"
          name="mood_after_meal"
          value={form.mood_after_meal}
          onChange={(v) => set('mood_after_meal', v)}
          options={MOOD_OPTIONS}
        />
        {errors.mood_after_meal && <p className="text-sm text-red-400">{errors.mood_after_meal}</p>}

        <WellnessChipGroup
          label="Digestion after meal"
          name="digestion_after_meal"
          value={form.digestion_after_meal}
          onChange={(v) => set('digestion_after_meal', v)}
          options={DIGESTION_OPTIONS}
          columns={2}
        />
        {errors.digestion_after_meal && (
          <p className="text-sm text-red-400">{errors.digestion_after_meal}</p>
        )}

        <WellnessChipGroup
          label="Energy level"
          name="energy_level"
          value={form.energy_level}
          onChange={(v) => set('energy_level', v)}
          options={ENERGY_OPTIONS}
        />
        {errors.energy_level && <p className="text-sm text-red-400">{errors.energy_level}</p>}

        <WellnessChipGroup
          label="Stress level"
          name="stress_level"
          value={form.stress_level}
          onChange={(v) => set('stress_level', v)}
          options={STRESS_OPTIONS}
          columns={2}
        />
        {errors.stress_level && <p className="text-sm text-red-400">{errors.stress_level}</p>}
      </div>

      <Button type="submit" variant="gradient" glow className="w-full sm:w-auto" disabled={submitting}>
        {submitting ? 'Analyzing with Ayurvedic engine…' : 'Log meal & earn wellness points'}
      </Button>
    </motion.form>
  )
}
