export function formatCurrency(amount: number, fractionDigits = 0): string {
  return new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(Number.isFinite(amount) ? amount : 0)
}

export function formatPercent(decimal: number, fractionDigits = 1): string {
  return `${(decimal * 100).toFixed(fractionDigits)}%`
}
