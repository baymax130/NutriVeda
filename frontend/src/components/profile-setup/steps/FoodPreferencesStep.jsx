import { FormTextarea, OptionPills } from '@/components/ui'
import { FOOD_PREFERENCES } from '@/data/profileOptions'

export default function FoodPreferencesStep({ form, errors, onChange }) {
  return (
    <div className="space-y-5">
      <OptionPills
        label="Food preference *"
        name="food_preference"
        value={form.food_preference}
        options={FOOD_PREFERENCES}
        onChange={onChange}
        error={errors.food_preference}
      />
      <FormTextarea
        label="Allergies (optional)"
        name="allergies"
        value={form.allergies}
        onChange={onChange}
        placeholder="e.g. nuts, dairy, gluten…"
      />
      <FormTextarea
        label="Favorite foods (optional)"
        name="favorite_foods"
        value={form.favorite_foods}
        onChange={onChange}
        placeholder="Foods you love and want more of…"
      />
      <FormTextarea
        label="Disliked foods (optional)"
        name="disliked_foods"
        value={form.disliked_foods}
        onChange={onChange}
        placeholder="Foods to avoid in meal plans…"
      />
    </div>
  )
}
