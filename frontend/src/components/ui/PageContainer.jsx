export default function PageContainer({
  children,
  className = '',
  size = 'default',
  as: Component = 'div',
}) {
  const sizes = {
    narrow: 'max-w-2xl',
    default: 'max-w-7xl',
    wide: 'max-w-[90rem]',
    full: 'max-w-full',
  }

  return (
    <Component
      className={`relative z-10 mx-auto w-full px-4 sm:px-6 lg:px-8 ${sizes[size]} ${className}`}
    >
      {children}
    </Component>
  )
}
