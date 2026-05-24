import { motion } from 'framer-motion'

export default function SectionHeading({ label, title, subtitle, align = 'center', className = '' }) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      className={`mb-12 max-w-3xl sm:mb-16 ${alignClass} ${className}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {label && <p className="label-caps mb-3">{label}</p>}
      <h2 className="heading-lg">
        {title}
      </h2>
      {subtitle && <p className="body-muted mt-4 text-base sm:text-lg">{subtitle}</p>}
    </motion.div>
  )
}
