import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Card, Button, AnimatedCounter, ProgressRing, Spinner } from '@/components/ui'
import { WellnessBarChart, WellnessLineChart } from '@/components/charts'
import ChartEmptyState from '@/components/charts/ChartEmptyState'
import WellnessChartCard from './WellnessChartCard'
import { MealLogHistory } from '@/components/meal-logger'
import { ROUTES } from '@/utils/constants'

function BadgeCard({ badge }) {
  return (
    <motion.div
      className={`relative overflow-hidden rounded-2xl border p-4 ${
        badge.earned
          ? 'border-emerald-500/40 bg-emerald-500/10 shadow-lg shadow-emerald-500/10'
          : 'border-white/10 bg-white/[0.03]'
      }`}
      whileHover={{ scale: 1.02 }}
    >
      {badge.earned && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-400/10 to-transparent" />
      )}
      <span className="text-2xl">{badge.icon}</span>
      <p className="mt-2 font-medium text-cream-100">{badge.name}</p>
      <p className="mt-1 text-xs text-cream-400">{badge.description}</p>
      {!badge.earned && badge.progress != null && (
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
            style={{ width: `${badge.progress}%` }}
          />
        </div>
      )}
    </motion.div>
  )
}

function hasActivity(data, keys) {
  if (!data?.length) return false
  return data.some((row) => keys.some((k) => Number(row[k]) !== 0))
}

export default function DashboardWellness({ stats, loading, error, onRetry }) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-12">
        <Spinner />
        <p className="text-sm text-cream-400">Loading wellness analytics…</p>
      </div>
    )
  }

  if (error) {
    return (
      <Card hover={false}>
        <p className="text-sm text-red-400">{error}</p>
        {onRetry && (
          <Button className="mt-4" size="sm" onClick={onRetry}>
            Retry
          </Button>
        )}
      </Card>
    )
  }

  if (!stats?.wellness) {
    return (
      <Card hover={false}>
        <h3 className="font-display font-semibold text-cream-50">Wellness points</h3>
        <p className="mt-2 text-sm text-cream-400">
          Log your first meal to start earning Ayurvedic wellness points and unlock charts.
        </p>
        <Link to={ROUTES.MEAL_LOGGER} className="mt-4 inline-block">
          <Button variant="gradient" size="sm" glow>
            Start meal logging
          </Button>
        </Link>
      </Card>
    )
  }

  const { wellness, daily_score, recent_logs, badges, charts, digestion, total_logs } = stats
  const weeklyData = (charts?.weekly_score || []).map((d) => ({
    ...d,
    score: d.points ?? d.score ?? 0,
  }))
  const pointTrend = charts?.point_trend || []
  const hydration = charts?.hydration || []
  const mealConsistency = charts?.meal_consistency || []
  const moodTrends = charts?.mood_trends || []
  const streakHistory = charts?.streak_history || []

  return (
    <div className="space-y-6">
      <motion.div
        className="glass-panel overflow-hidden border border-emerald-500/20"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="grid gap-6 p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:p-8">
          <ProgressRing progress={wellness.progress || 0} size={140} label="to next level" />
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-xs uppercase text-cream-500">Total points</p>
              <p className="font-display text-3xl font-bold text-emerald-300">
                <AnimatedCounter value={wellness.total_points} />
              </p>
            </div>
            <div>
              <p className="text-xs uppercase text-cream-500">Today&apos;s score</p>
              <p className="font-display text-3xl font-bold text-cream-50">
                {daily_score >= 0 ? '+' : ''}
                <AnimatedCounter value={daily_score} />
              </p>
            </div>
            <div>
              <p className="text-xs uppercase text-cream-500">Streak</p>
              <p className="font-display text-3xl font-bold text-amber-300">
                <AnimatedCounter value={wellness.streak_days} />{' '}
                <span className="text-lg">days</span>
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 px-6 py-3 sm:px-8">
          <p className="text-sm text-cream-300">
            Level: <span className="font-semibold text-emerald-300">{wellness.wellness_level}</span>
            {wellness.nextLevel && (
              <span className="text-cream-500">
                {' '}
                · {wellness.pointsToNext} pts to {wellness.nextLevel}
              </span>
            )}
            {total_logs != null && (
              <span className="text-cream-500"> · {total_logs} meals logged</span>
            )}
          </p>
        </div>
      </motion.div>

      {digestion?.total_logs > 0 && (
        <Card title="Digestion wellness" subtitle="Average comfort from recent meal logs">
          <div className="flex items-end gap-4">
            <p className="font-display text-4xl font-bold text-emerald-300">
              {digestion.average_score}
              <span className="text-lg text-cream-500">/100</span>
            </p>
            <p className="body-muted text-sm">Based on {digestion.total_logs} logs (30 days)</p>
          </div>
        </Card>
      )}

      {badges?.length > 0 && (
        <section>
          <h3 className="mb-4 font-display text-lg font-semibold text-cream-50">Badges</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {badges.map((b) => (
              <BadgeCard key={b.id} badge={b} />
            ))}
          </div>
        </section>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <WellnessChartCard
          data={weeklyData}
          dataKey="score"
          title="Weekly wellness score"
          subtitle="Points earned per day (last 7 days)"
          emptyMessage="Log meals this week to see your daily points."
        />
        <Card title="Point trends" subtitle="Cumulative points over 7 days">
          {hasActivity(pointTrend, ['points', 'cumulative']) ? (
            <WellnessLineChart data={pointTrend} dataKey="cumulative" color="#34d399" />
          ) : (
            <ChartEmptyState message="Your point trajectory appears after you log meals." />
          )}
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <WellnessChartCard
          data={mealConsistency}
          dataKey="meals"
          title="Meal consistency"
          subtitle="Meals logged per day"
          emptyMessage="Log at least one meal per day to track consistency."
        />
        <Card title="Hydration tracking" subtitle="Hydration quality from meal logs">
          {hasActivity(hydration, ['hydration']) ? (
            <WellnessLineChart
              data={hydration}
              dataKey="hydration"
              color="#2dd4bf"
              yDomain={[0, 100]}
            />
          ) : (
            <ChartEmptyState message="Record water intake when logging meals to see hydration trends." />
          )}
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Mood trends" subtitle="Post-meal mood score (7 days)">
          {hasActivity(moodTrends, ['mood_score']) ? (
            <WellnessLineChart
              data={moodTrends}
              dataKey="mood_score"
              color="#a78bfa"
              yDomain={[0, 100]}
            />
          ) : (
            <ChartEmptyState message="Log your mood after meals to see mood patterns." />
          )}
        </Card>
        <WellnessChartCard
          data={streakHistory}
          dataKey="logged"
          title="Logging streak"
          subtitle="Days with at least one meal log (14 days)"
          emptyMessage="Build your streak by logging meals daily."
          yDomain={[0, 1]}
        />
      </div>

      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-semibold text-cream-50">Recent meal logs</h3>
          <Link to={ROUTES.MEAL_LOGGER}>
            <Button variant="outline" size="sm">
              Log a meal
            </Button>
          </Link>
        </div>
        {recent_logs?.length ? (
          <MealLogHistory logs={recent_logs} />
        ) : (
          <ChartEmptyState message="No meal logs yet. Log your first meal to begin tracking." />
        )}
      </section>
    </div>
  )
}
