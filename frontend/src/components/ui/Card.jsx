import { motion } from 'framer-motion'

export default function Card({
  children,
  className = '',
  title,
  subtitle,
  hover = true,
  glow = false,
  padding = true,
  ...props
}) {
  const Wrapper = hover ? motion.div : 'div'
  const motionProps = hover
    ? {
        whileHover: { y: -4, transition: { duration: 0.25 } },
        transition: { type: 'spring', stiffness: 400, damping: 28 },
      }
    : {}

  return (
    <Wrapper
      className={`glass-panel ${hover ? 'glass-panel-hover' : ''} ${glow ? 'glow-emerald' : ''} ${padding ? 'p-6 sm:p-7' : ''} ${className}`}
      {...motionProps}
      {...props}
    >
      {(title || subtitle) && (
        <div className="mb-5">
          {title && (
            <h3 className="font-display text-lg font-semibold tracking-tight text-cream-50 sm:text-xl">
              {title}
            </h3>
          )}
          {subtitle && <p className="mt-1.5 text-sm text-cream-300">{subtitle}</p>}
        </div>
      )}
      {children}
    </Wrapper>
  )
}
