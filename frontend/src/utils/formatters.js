export function formatDate(date, options = {}) {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...options,
  }).format(new Date(date))
}

export function capitalize(str = '') {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

export function truncate(str, maxLength = 80) {
  if (!str || str.length <= maxLength) return str
  return `${str.slice(0, maxLength)}…`
}
