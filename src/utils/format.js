export function formatCurrency(amount, symbol = '৳') {
  const rounded = Math.round(amount)
  return `${symbol}${rounded.toLocaleString('en-US')}`
}

export function timeAgo(isoString, t) {
  const diffMs = Date.now() - new Date(isoString).getTime()
  const mins = Math.max(0, Math.floor(diffMs / 60000))
  if (mins < 1) return t('time.justNow')
  return t('time.minAgo', { count: mins })
}

export function formatClock(isoString) {
  return new Date(isoString).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
}
