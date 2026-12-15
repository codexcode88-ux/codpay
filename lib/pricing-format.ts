const ZERO_DECIMAL = new Set(['IDR', 'KRW', 'IQD', 'MNT', 'SYP', 'PKR', 'DZD'])

export function decimalsFor(currency: string) {
  return ZERO_DECIMAL.has(currency) ? 0 : 2
}

export function formatNumber(value: number, currency: string) {
  const d = decimalsFor(currency)
  return new Intl.NumberFormat('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: d }).format(value)
}

export function formatMoney(value: number, currency: string) {
  const d = decimalsFor(currency)
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency,
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  }).format(value)
}

export function formatPercent(value: number) {
  return `${new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(value)}%`
}

export function formatRule(
  tier: { percent: number; fixed?: number; minFee?: number },
  currency: string,
) {
  let rule = formatPercent(tier.percent)
  if (tier.fixed) rule += ` + ${formatNumber(tier.fixed, currency)} ${currency}`
  if (tier.minFee) rule += ` (min. ${formatNumber(tier.minFee, currency)} ${currency})`
  return rule
}

export function formatRange(min: number | undefined, max: number | undefined, currency: string) {
  if (min === undefined && max === undefined) return 'Tanpa batas khusus'
  if (min !== undefined && max !== undefined)
    return `${formatNumber(min, currency)} – ${formatNumber(max, currency)} ${currency}`
  if (min !== undefined) return `min. ${formatNumber(min, currency)} ${currency}`
  return `maks. ${formatNumber(max as number, currency)} ${currency}`
}

export function formatAmountInput(raw: string, currency: string) {
  const d = decimalsFor(currency)
  const cleaned = raw.replace(/[^\d,]/g, '')
  const [intPart = '', ...rest] = cleaned.split(',')
  const intDigits = intPart.replace(/^0+(?=\d)/, '').slice(0, 13)
  const grouped = intDigits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  if (d === 0 || rest.length === 0) return grouped
  return `${grouped},${rest.join('').slice(0, d)}`
}

export function parseAmountInput(display: string) {
  if (!display) return Number.NaN
  return Number(display.replace(/\./g, '').replace(',', '.'))
}
