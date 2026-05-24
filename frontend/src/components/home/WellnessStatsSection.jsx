import { wellnessStats } from '@/data/wellnessStats'
import { HOME_SECTIONS } from '@/utils/constants'
import SectionHeading from './SectionHeading'
import StatCounter from './StatCounter'

export default function WellnessStatsSection() {
  return (
    <section id={HOME_SECTIONS.STATS} className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Impact"
          title={
            <>
              Numbers that <span className="text-gradient">matter</span>
            </>
          }
          subtitle="Real scale. Real engagement. A growing community choosing balance over burnout."
        />
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {wellnessStats.map((stat) => (
            <StatCounter
              key={stat.id}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              icon={stat.icon}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
