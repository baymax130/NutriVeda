import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '@/utils/constants'

export function useScrollTo() {
  const location = useLocation()
  const navigate = useNavigate()

  const scrollTo = useCallback(
    (sectionId, options = {}) => {
      const { behavior = 'smooth', offset = 80 } = options

      const runScroll = () => {
        const el = document.getElementById(sectionId)
        if (!el) return
        const top = el.getBoundingClientRect().top + window.scrollY - offset
        window.scrollTo({ top, behavior })
      }

      if (location.pathname !== ROUTES.HOME) {
        navigate(ROUTES.HOME, { state: { scrollTo: sectionId } })
        return
      }

      runScroll()
    },
    [location.pathname, navigate],
  )

  return scrollTo
}
