export type TxType = 'deposit' | 'payout'

export type FeeTier = {
  min?: number
  max?: number
  percent: number
  fixed?: number
  minFee?: number
}

export type PricingMethod = {
  id: string
  name: string
  detail?: string
  type: TxType
  tiers: FeeTier[]
  note?: string
}

export type MarketPricing = {
  code: string
  name: string
  currency: string
  regionId: string
  methods: PricingMethod[]
}

export type MethodOption = {
  id: string
  name: string
  detail?: string
  type: TxType
  min?: number
  max?: number
}

export type MarketOption = {
  code: string
  name: string
  currency: string
  regionId: string
  methods: MethodOption[]
}

const ZERO_DECIMAL = new Set(['IDR', 'KRW', 'IQD', 'MNT', 'SYP', 'PKR', 'DZD'])

export function currencyDecimals(currency: string) {
  return ZERO_DECIMAL.has(currency) ? 0 : 2
}

function flat(
  code: string,
  name: string,
  deposit: number,
  payout: number,
  range: { dep?: [number, number]; pay?: [number, number] },
  detail?: string,
): PricingMethod[] {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return [
    {
      id: `${code}-dep-${slug}`,
      name,
      detail,
      type: 'deposit',
      tiers: [{ percent: deposit, min: range.dep?.[0], max: range.dep?.[1] }],
    },
    {
      id: `${code}-pay-${slug}`,
      name,
      detail,
      type: 'payout',
      tiers: [{ percent: payout, min: range.pay?.[0], max: range.pay?.[1] }],
    },
  ]
}

const both = (r: [number, number]) => ({ dep: r, pay: r })

export const PRICING: MarketPricing[] = [
  {
    code: 'TR',
    name: 'Turki',
    currency: 'TRY',
    regionId: 'mena',
    methods: [
      {
        id: 'tr-dep-havale',
        name: 'Havale',
        type: 'deposit',
        tiers: [
          { min: 100, max: 999, percent: 7 },
          { min: 1000, max: 300000, percent: 6.5 },
        ],
      },
      {
        id: 'tr-pay-havale',
        name: 'Havale',
        type: 'payout',
        tiers: [{ min: 3000, max: 300000, percent: 1 }],
      },
    ],
  },
  {
    code: 'EG',
    name: 'Mesir',
    currency: 'EGP',
    regionId: 'mena',
    methods: flat('eg', 'InstaPay, Orange, Vodafone, Axis', 5, 2.5, { dep: [15, 60000], pay: [50, 60000] }),
  },
  {
    code: 'LB',
    name: 'Lebanon',
    currency: 'USD',
    regionId: 'mena',
    methods: flat('lb', 'Whish Money', 9, 3.5, both([5, 1000])),
  },
  {
    code: 'IQ',
    name: 'Irak',
    currency: 'IQD',
    regionId: 'mena',
    methods: flat('iq', 'Bank Transfer', 9, 3.5, both([1000, 2000000]), 'Al-Rafidain / SuperQi, FIB'),
  },
  {
    code: 'AE',
    name: 'Uni Emirat Arab',
    currency: 'AED',
    regionId: 'mena',
    methods: flat('ae', 'Bank Transfer P2P', 7.5, 3.5, both([50, 20000])),
  },
  {
    code: 'JO',
    name: 'Yordania',
    currency: 'JOD',
    regionId: 'mena',
    methods: flat('jo', 'Orange Money', 7.5, 3.5, { dep: [1, 1000], pay: [5, 1000] }),
  },
  {
    code: 'SA',
    name: 'Arab Saudi',
    currency: 'SAR',
    regionId: 'mena',
    methods: flat('sa', 'Barq Wallet', 7.5, 3.5, { dep: [10, 1000], pay: [10, 1500] }),
  },
  {
    code: 'SY',
    name: 'Suriah',
    currency: 'SYP',
    regionId: 'mena',
    methods: flat('sy', 'Sham Cash', 7.5, 3.5, both([100, 100000])),
  },
  {
    code: 'MA',
    name: 'Maroko',
    currency: 'MAD',
    regionId: 'mena',
    methods: flat('ma', 'Bank Transfer', 7.5, 3.5, both([10, 10000]), 'CIH, Al Barid, Société Générale, BoA'),
  },
  {
    code: 'BH',
    name: 'Bahrain',
    currency: 'BHD',
    regionId: 'mena',
    methods: flat('bh', 'BenefitPay', 7.5, 3.5, { dep: [5, 3000], pay: [20, 3000] }),
  },
  {
    code: 'DZ',
    name: 'Aljazair',
    currency: 'DZD',
    regionId: 'mena',
    methods: flat('dz', 'BaridiMob', 7.5, 3.5, { dep: [500, 200000], pay: [2500, 200000] }),
  },
  {
    code: 'PK',
    name: 'Pakistan',
    currency: 'PKR',
    regionId: 'asia-selatan',
    methods: flat('pk', 'JazzCash, EasyPaisa', 8, 2.5, both([1000, 50000])),
  },
  {
    code: 'IN',
    name: 'India',
    currency: 'INR',
    regionId: 'asia-selatan',
    methods: [
      { id: 'in-dep-upi', name: 'UPI Intent', detail: 'UTR flow', type: 'deposit', tiers: [{ percent: 6.5 }] },
      { id: 'in-pay-imps', name: 'IMPS', type: 'payout', tiers: [{ percent: 3.5, fixed: 6 }] },
    ],
  },
  {
    code: 'KR',
    name: 'Korea Selatan',
    currency: 'KRW',
    regionId: 'asia-timur',
    methods: [
      {
        id: 'kr-dep-bank',
        name: 'Bank Transfer',
        type: 'deposit',
        tiers: [{ min: 20000, max: 3000000, percent: 8 }],
      },
      {
        id: 'kr-dep-kakao',
        name: 'KakaoPay',
        type: 'deposit',
        tiers: [{ min: 20000, max: 5000000, percent: 9.5 }],
      },
      {
        id: 'kr-pay-bank',
        name: 'Bank Transfer',
        type: 'payout',
        tiers: [{ min: 20000, max: 5000000, percent: 3.5 }],
      },
    ],
  },
  {
    code: 'MN',
    name: 'Mongolia',
    currency: 'MNT',
    regionId: 'asia-timur',
    methods: [
      {
        id: 'mn-dep-bank',
        name: 'Bank Transfer',
        type: 'deposit',
        tiers: [{ min: 3500, max: 25000000, percent: 7.5 }],
      },
      {
        id: 'mn-dep-qpay',
        name: 'QPay',
        detail: 'QR deeplink',
        type: 'deposit',
        tiers: [{ min: 3500, max: 25000000, percent: 8 }],
      },
      {
        id: 'mn-pay-bank',
        name: 'Bank Transfer',
        type: 'payout',
        tiers: [{ min: 3500, max: 25000000, percent: 3 }],
      },
    ],
  },
  {
    code: 'ID',
    name: 'Indonesia',
    currency: 'IDR',
    regionId: 'asia-tenggara',
    methods: [
      {
        id: 'id-dep-qris',
        name: 'QRIS',
        type: 'deposit',
        tiers: [{ min: 10000, max: 10000000, percent: 1.3 }],
      },
      {
        id: 'id-dep-va',
        name: 'Virtual Account',
        type: 'deposit',
        tiers: [{ min: 10000, max: 20000000, percent: 2, fixed: 4000 }],
      },
      {
        id: 'id-dep-dana',
        name: 'DANA',
        detail: 'E-wallet',
        type: 'deposit',
        tiers: [{ min: 10000, max: 10000000, percent: 3 }],
        note: 'Tarif DANA berkisar 2–3%. Kalkulator memakai batas atas sebagai estimasi aman.',
      },
      {
        id: 'id-pay-bank',
        name: 'Bank & e-wallet',
        detail: 'Semua bank & e-wallet',
        type: 'payout',
        tiers: [{ min: 10000, max: 10000000, percent: 0.5, fixed: 1300 }],
      },
    ],
  },
  {
    code: 'SG',
    name: 'Singapura',
    currency: 'SGD',
    regionId: 'asia-tenggara',
    methods: flat('sg', 'PayNow QR', 6.5, 3, both([30, 10000])),
  },
  {
    code: 'TH',
    name: 'Thailand',
    currency: 'THB',
    regionId: 'asia-tenggara',
    methods: [
      {
        id: 'th-dep-qr',
        name: 'PromptPay QR',
        type: 'deposit',
        tiers: [{ min: 20, max: 50000, percent: 4.5 }],
      },
      {
        id: 'th-pay-bank',
        name: 'Bank Transfer',
        type: 'payout',
        tiers: [{ min: 20, max: 50000, percent: 1.5, minFee: 12 }],
      },
    ],
  },
  {
    code: 'MY',
    name: 'Malaysia',
    currency: 'MYR',
    regionId: 'asia-tenggara',
    methods: flat('my', "Bank, Touch 'n Go, DuitNow", 4, 2, both([30, 20000])),
  },
]

export function methodRange(method: PricingMethod) {
  const mins = method.tiers.map((t) => t.min).filter((v): v is number => v !== undefined)
  const maxs = method.tiers.map((t) => t.max).filter((v): v is number => v !== undefined)
  return {
    min: mins.length ? Math.min(...mins) : undefined,
    max: maxs.length ? Math.max(...maxs) : undefined,
  }
}

export function getMarketOptions(): MarketOption[] {
  return PRICING.map((m) => ({
    code: m.code,
    name: m.name,
    currency: m.currency,
    regionId: m.regionId,
    methods: m.methods.map((method) => ({
      id: method.id,
      name: method.name,
      detail: method.detail,
      type: method.type,
      ...methodRange(method),
    })),
  }))
}

export type FeeQuote = {
  ok: true
  market: string
  currency: string
  type: TxType
  method: { id: string; name: string }
  amount: number
  percent: number
  percentFee: number
  fixed: number
  minFeeApplied: boolean
  fee: number
  settlementAmount: number
  effectiveRate: number
  note?: string
}

export type FeeError = {
  ok: false
  code: 'INVALID_INPUT' | 'UNKNOWN_MARKET' | 'UNKNOWN_METHOD' | 'OUT_OF_RANGE'
  error: string
  min?: number
  max?: number
}

const round = (value: number, decimals: number) => {
  const factor = 10 ** decimals
  return Math.round(value * factor) / factor
}

export function calculateFee(input: {
  market: string
  type: string
  method: string
  amount: number
}): FeeQuote | FeeError {
  const market = PRICING.find((m) => m.code === input.market)
  if (!market) return { ok: false, code: 'UNKNOWN_MARKET', error: 'Market tidak ditemukan.' }

  if (input.type !== 'deposit' && input.type !== 'payout') {
    return { ok: false, code: 'INVALID_INPUT', error: 'Jenis transaksi tidak valid.' }
  }

  const method = market.methods.find((m) => m.id === input.method && m.type === input.type)
  if (!method) {
    return { ok: false, code: 'UNKNOWN_METHOD', error: 'Metode pembayaran tidak tersedia untuk pilihan ini.' }
  }

  const decimals = currencyDecimals(market.currency)
  const amount = round(input.amount, decimals)
  if (!Number.isFinite(amount) || amount <= 0) {
    return { ok: false, code: 'INVALID_INPUT', error: 'Masukkan nominal yang lebih dari nol.' }
  }

  const tier = method.tiers.find(
    (t) => (t.min === undefined || amount >= t.min) && (t.max === undefined || amount <= t.max),
  )
  if (!tier) {
    const range = methodRange(method)
    return {
      ok: false,
      code: 'OUT_OF_RANGE',
      error: 'Nominal berada di luar batas transaksi untuk metode ini.',
      ...range,
    }
  }

  const percentFee = amount * (tier.percent / 100)
  const fixed = tier.fixed ?? 0
  const raw = percentFee + fixed
  const minFeeApplied = tier.minFee !== undefined && raw < tier.minFee
  const fee = round(minFeeApplied ? (tier.minFee as number) : raw, decimals)
  const settlementAmount = round(input.type === 'deposit' ? amount - fee : amount + fee, decimals)

  return {
    ok: true,
    market: market.code,
    currency: market.currency,
    type: input.type,
    method: { id: method.id, name: method.name },
    amount,
    percent: tier.percent,
    percentFee: round(percentFee, decimals),
    fixed,
    minFeeApplied,
    fee,
    settlementAmount,
    effectiveRate: round((fee / amount) * 100, 2),
    note: method.note,
  }
}
