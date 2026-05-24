export const WELLNESS_UPDATED = 'nutriveda:wellness-updated'

export function notifyWellnessUpdated(detail = {}) {
  window.dispatchEvent(new CustomEvent(WELLNESS_UPDATED, { detail }))
}
