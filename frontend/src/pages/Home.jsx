import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  HeroSection,
  FeaturesSection,
  DoshaSection,
  AyurvedaInfoSection,
  WellnessStatsSection,
  TestimonialsSection,
  FinalCTASection,
} from '@/components/home'

export default function Home() {
  const location = useLocation()

  useEffect(() => {
    const sectionId = location.state?.scrollTo
    if (!sectionId) return

    const timer = setTimeout(() => {
      const el = document.getElementById(sectionId)
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 80
        window.scrollTo({ top, behavior: 'smooth' })
      }
      window.history.replaceState({}, document.title)
    }, 100)

    return () => clearTimeout(timer)
  }, [location.state])

  return (
    <div className="overflow-x-hidden">
      <HeroSection />
      <FeaturesSection />
      <DoshaSection />
      <AyurvedaInfoSection />
      <WellnessStatsSection />
      <TestimonialsSection />
      <FinalCTASection />
    </div>
  )
}
