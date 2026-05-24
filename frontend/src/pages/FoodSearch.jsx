import { useEffect, useRef, useState } from 'react'
import { FoodCard } from '@/components/cards'
import { FoodSearchForm } from '@/components/forms'
import { Skeleton, Spinner } from '@/components/ui'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { foodService } from '@/services/foodService'

const DEBOUNCE_MS = 450
const MIN_SEARCH_CHARS = 2

export default function FoodSearch() {
  const [query, setQuery] = useState('')
  const [foods, setFoods] = useState([])
  const [initialLoading, setInitialLoading] = useState(true)
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState(null)

  const debouncedQuery = useDebouncedValue(query, DEBOUNCE_MS)
  const baselineFoodsRef = useRef([])
  const requestIdRef = useRef(0)
  const abortRef = useRef(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setError(null)
      try {
        const { data } = await foodService.list()
        if (cancelled) return
        const list = data.foods || []
        baselineFoodsRef.current = list
        setFoods(list)
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || 'Failed to load foods')
          setFoods([])
        }
      } finally {
        if (!cancelled) setInitialLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (initialLoading) return

    const trimmed = debouncedQuery.trim()

    if (!trimmed) {
      abortRef.current?.abort()
      setSearching(false)
      setError(null)
      setFoods(baselineFoodsRef.current)
      return
    }

    if (trimmed.length < MIN_SEARCH_CHARS) {
      abortRef.current?.abort()
      setSearching(false)
      setError(null)
      return
    }

    const reqId = ++requestIdRef.current
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setSearching(true)
    setError(null)

    ;(async () => {
      try {
        const { data } = await foodService.search(trimmed, { signal: controller.signal })
        if (requestIdRef.current !== reqId || controller.signal.aborted) return
        setFoods(data.foods || [])
      } catch (err) {
        if (controller.signal.aborted || requestIdRef.current !== reqId) return
        if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return
        setError(err.response?.data?.message || 'Search failed')
      } finally {
        if (requestIdRef.current === reqId && !controller.signal.aborted) {
          setSearching(false)
        }
      }
    })()

    return () => controller.abort()
  }, [debouncedQuery, initialLoading])

  const trimmedQuery = query.trim()
  const awaitingDebounce =
    !initialLoading && trimmedQuery.length >= MIN_SEARCH_CHARS && trimmedQuery !== debouncedQuery.trim()
  const showSearchIndicator = searching || awaitingDebounce
  const showEmpty =
    !initialLoading && !showSearchIndicator && foods.length === 0 && trimmedQuery.length >= MIN_SEARCH_CHARS

  return (
    <div className="space-y-6">
      <div>
        <p className="label-caps">Food intel</p>
        <h2 className="heading-lg mt-1">Ayurvedic food search</h2>
        <p className="body-muted mt-2">
          Search the Nutriveda food database — dosha suitability, digestion, and benefits.
        </p>
      </div>

      <div className="relative">
        <FoodSearchForm
          value={query}
          onChange={setQuery}
          placeholder="Search ginger, turmeric, ghee…"
        />
        {showSearchIndicator && (
          <div
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
            aria-hidden
          >
            <Spinner size="sm" />
          </div>
        )}
      </div>

      {trimmedQuery.length === 1 && (
        <p className="text-xs text-cream-500">Type at least 2 characters to search</p>
      )}

      {error && <p className="text-sm text-red-400">{error}</p>}

      {initialLoading ? (
        <div className="grid min-h-[280px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-44 w-full" />
          ))}
        </div>
      ) : (
        <div
          className="relative min-h-[280px]"
          aria-busy={showSearchIndicator}
          aria-live="polite"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {foods.map((food) => (
              <FoodCard key={food.id ?? food.food_name} {...food} />
            ))}
          </div>
          {showSearchIndicator && (
            <div
              className="pointer-events-none absolute inset-0 rounded-2xl bg-charcoal-950/20"
              aria-hidden
            />
          )}
        </div>
      )}

      {showEmpty && (
        <p className="rounded-2xl border border-white/[0.06] bg-charcoal-800/40 py-12 text-center text-sm text-cream-300">
          No foods match — try another search
        </p>
      )}
    </div>
  )
}
