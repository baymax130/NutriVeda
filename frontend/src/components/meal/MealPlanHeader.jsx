export default function MealPlanHeader({ title = "Today's fuel", subtitle }) {
  return (
    <div>
      <p className="label-caps">Nourish</p>
      <h2 className="heading-lg mt-1">{title}</h2>
      {subtitle && <p className="body-muted mt-2">{subtitle}</p>}
    </div>
  )
}
