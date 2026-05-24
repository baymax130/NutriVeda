import { Link } from 'react-router-dom'
import {
  StatsGrid,
  WellnessChartCard,
  DoshaHeroSection,
  DashboardDoshaPanel,
  DashboardInsights,
  DashboardMealPlan,
  DashboardWellness,
} from '@/components/dashboard'
import { Spinner, Button } from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'
import { useDashboardData } from '@/hooks/useDashboardData'
import { useWellnessStats } from '@/hooks/useWellnessStats'
import { buildDashboardStats, buildWellnessChartData } from '@/utils/buildDashboardStats'
import { ROUTES } from '@/utils/constants'

export default function Dashboard() {
  const { user } = useAuth()
  const { dosha, profile, mealPlan, loading, error, reload, hasDosha } = useDashboardData()
  const {
    stats: wellnessStats,
    loading: wellnessLoading,
    error: wellnessError,
    reload: reloadWellness,
  } = useWellnessStats()

  if (loading) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4">
        <Spinner size="lg" />
        <p className="text-sm text-cream-300">Loading your wellness dashboard…</p>
      </div>
    )
  }

  if (error && !hasDosha) {
    return (
      <div className="glass-panel p-8 text-center">
        <p className="text-red-400">{error}</p>
        <Button className="mt-4" onClick={reload}>
          Retry
        </Button>
      </div>
    )
  }

  const stats = buildDashboardStats({
    dosha,
    profile,
    mealPlan,
    wellness: wellnessStats?.wellness,
  })
  const chartData = hasDosha
    ? buildWellnessChartData(dosha.percentage_distribution)
    : []

  return (
    <div className="space-y-8">
      <DoshaHeroSection dosha={dosha} name={user?.name} />

      <StatsGrid stats={stats} />

      {hasDosha ? (
        <>
          <DashboardDoshaPanel dosha={dosha} />
          <WellnessChartCard
            data={chartData}
            dataKey="score"
            title="Dosha distribution"
            subtitle="Percentage share from your latest analysis"
          />
          <DashboardMealPlan mealPlan={mealPlan} dosha={dosha} />
          <DashboardWellness
            stats={wellnessStats}
            loading={wellnessLoading}
            error={wellnessError}
            onRetry={reloadWellness}
          />
          <DashboardInsights dosha={dosha} />
        </>
      ) : (
        <div className="glass-panel p-6 text-center sm:p-8">
          <p className="body-muted">
            Complete your dosha quiz to unlock charts, insights, and personalized recommendations.
          </p>
          <Link to={ROUTES.DOSHA_QUIZ} className="mt-4 inline-block">
            <Button variant="gradient" glow>
              Start dosha quiz
            </Button>
          </Link>
        </div>
      )}
    </div>
  )
}
