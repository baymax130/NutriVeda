import { useEffect, useState } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'

export default function AnimatedCounter({ value = 0, className = '' }) {
  const spring = useSpring(0, { stiffness: 80, damping: 20 })
  const display = useTransform(spring, (v) => Math.round(v))
  const [shown, setShown] = useState(0)

  useEffect(() => {
    spring.set(Number(value) || 0)
  }, [value, spring])

  useEffect(() => {
    return display.on('change', (v) => setShown(v))
  }, [display])

  return (
    <motion.span className={className} key={shown}>
      {shown}
    </motion.span>
  )
}
