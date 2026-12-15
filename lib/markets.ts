export type Fee = {
  rate: string
  range?: string
}

export type Method = {
  name: string
  detail?: string
  payIn?: Fee[]
  payOut?: Fee
}

export type Market = {
  code: string
  name: string
  currency: string
  regionId: string
  methods: Method[]
  limits?: string
  settlement: string
  integration: string[]
  traffic: string
  conversion?: string
}

export type MarketRegion = {
  id: string
  name: string
}

export const MARKET_REGIONS: MarketRegion[] = [
  { id: 'mena', name: 'Timur Tengah & Afrika Utara' },
  { id: 'asia-selatan', name: 'Asia Selatan' },
  { id: 'asia-timur', name: 'Asia Timur' },
  { id: 'asia-tenggara', name: 'Asia Tenggara' },
]

const H2H_PP = ['Host-to-host (H2H)', 'Payment Page']
const PP = ['Payment Page']
const T0 = 'T+0, USDT, 0%'
const FTD = 'FTD + Trusted'

export const MARKETS: Market[] = [
  {
    code: 'TR',
    name: 'Turki',
    currency: 'TRY',
    regionId: 'mena',
    methods: [
      {
        name: 'Havale',
        payIn: [
          { rate: '7%', range: '100 – 999 TRY' },
          { rate: '6,5%', range: '1.000 – 300.000 TRY' },
        ],
        payOut: { rate: '1%', range: '3.000 – 300.000 TRY' },
      },
    ],
    settlement: T0,
    integration: H2H_PP,
    traffic: FTD,
  },
  {
    code: 'EG',
    name: 'Mesir',
    currency: 'EGP',
    regionId: 'mena',
    methods: [
      {
        name: 'InstaPay, Orange, Vodafone, Axis',
        payIn: [{ rate: '5%', range: '15 – 60.000 EGP' }],
        payOut: { rate: '2,5%', range: '50 – 60.000 EGP' },
      },
    ],
    settlement: T0,
    integration: H2H_PP,
    traffic: FTD,
  },
  {
    code: 'LB',
    name: 'Lebanon',
    currency: 'USD',
    regionId: 'mena',
    methods: [{ name: 'Whish Money', payIn: [{ rate: '9%' }], payOut: { rate: '3,5%' } }],
    limits: '5 – 1.000 USD',
    settlement: T0,
    integration: H2H_PP,
    traffic: FTD,
  },
  {
    code: 'IQ',
    name: 'Irak',
    currency: 'IQD',
    regionId: 'mena',
    methods: [
      {
        name: 'Bank Transfer',
        detail: 'Al-Rafidain / SuperQi, FIB',
        payIn: [{ rate: '9%' }],
        payOut: { rate: '3,5%' },
      },
    ],
    limits: '1.000 – 2.000.000 IQD',
    settlement: T0,
    integration: H2H_PP,
    traffic: FTD,
  },
  {
    code: 'AE',
    name: 'Uni Emirat Arab',
    currency: 'AED',
    regionId: 'mena',
    methods: [
      {
        name: 'Bank Transfer P2P',
        detail: 'Mashreq Bank, Maria Bank, Botem Bank, First Abu Dhabi Bank',
        payIn: [{ rate: '7,5%' }],
        payOut: { rate: '3,5%' },
      },
    ],
    limits: '50 – 20.000 AED',
    settlement: T0,
    integration: H2H_PP,
    traffic: FTD,
  },
  {
    code: 'JO',
    name: 'Yordania',
    currency: 'JOD',
    regionId: 'mena',
    methods: [
      {
        name: 'Orange Money',
        payIn: [{ rate: '7,5%', range: '1 – 1.000 JOD' }],
        payOut: { rate: '3,5%', range: '5 – 1.000 JOD' },
      },
    ],
    settlement: T0,
    integration: H2H_PP,
    traffic: FTD,
  },
  {
    code: 'SA',
    name: 'Arab Saudi',
    currency: 'SAR',
    regionId: 'mena',
    methods: [
      {
        name: 'Barq Wallet',
        payIn: [{ rate: '7,5%', range: '10 – 1.000 SAR' }],
        payOut: { rate: '3,5%', range: '10 – 1.500 SAR' },
      },
    ],
    settlement: T0,
    integration: H2H_PP,
    traffic: FTD,
  },
  {
    code: 'SY',
    name: 'Suriah',
    currency: 'SYP',
    regionId: 'mena',
    methods: [{ name: 'Sham Cash', payIn: [{ rate: '7,5%' }], payOut: { rate: '3,5%' } }],
    limits: '100 – 100.000 SYP',
    settlement: T0,
    integration: H2H_PP,
    traffic: FTD,
  },
  {
    code: 'MA',
    name: 'Maroko',
    currency: 'MAD',
    regionId: 'mena',
    methods: [
      {
        name: 'Bank Transfer',
        detail: 'CIH Bank, Al Barid Bank, Société Générale, Bank of Africa',
        payIn: [{ rate: '7,5%' }],
        payOut: { rate: '3,5%' },
      },
    ],
    limits: '10 – 10.000 MAD',
    settlement: T0,
    integration: H2H_PP,
    traffic: FTD,
  },
  {
    code: 'BH',
    name: 'Bahrain',
    currency: 'BHD',
    regionId: 'mena',
    methods: [
      {
        name: 'BenefitPay',
        payIn: [{ rate: '7,5%', range: '5 – 3.000 BHD' }],
        payOut: { rate: '3,5%', range: '20 – 3.000 BHD' },
      },
    ],
    settlement: T0,
    integration: H2H_PP,
    traffic: FTD,
  },
  {
    code: 'DZ',
    name: 'Aljazair',
    currency: 'DZD',
    regionId: 'mena',
    methods: [
      {
        name: 'BaridiMob',
        payIn: [{ rate: '7,5%', range: '500 – 200.000 DZD' }],
        payOut: { rate: '3,5%', range: '2.500 – 200.000 DZD' },
      },
    ],
    settlement: T0,
    integration: H2H_PP,
    traffic: FTD,
  },
  {
    code: 'PK',
    name: 'Pakistan',
    currency: 'PKR',
    regionId: 'asia-selatan',
    methods: [{ name: 'JazzCash, EasyPaisa P2P', payIn: [{ rate: '8%' }], payOut: { rate: '2,5%' } }],
    limits: '1.000 – 50.000 PKR',
    settlement: T0,
    integration: H2H_PP,
    traffic: FTD,
  },
  {
    code: 'IN',
    name: 'India',
    currency: 'INR',
    regionId: 'asia-selatan',
    methods: [
      {
        name: 'Quasi UPI Intent',
        detail: 'UTR flow · Pay-out via IMPS',
        payIn: [{ rate: '6,5%' }],
        payOut: { rate: '3,5% + 6 INR' },
      },
    ],
    settlement: T0,
    integration: H2H_PP,
    traffic: FTD,
    conversion: '65%',
  },
  {
    code: 'KR',
    name: 'Korea Selatan',
    currency: 'KRW',
    regionId: 'asia-timur',
    methods: [
      {
        name: 'Bank Transfer',
        detail: 'FTD/Trusted 50/50',
        payIn: [{ rate: '8%', range: '20.000 – 3.000.000 KRW' }],
        payOut: { rate: '3,5%', range: '20.000 – 5.000.000 KRW' },
      },
      {
        name: 'Quasi KakaoPay',
        detail: 'FTD/Trusted 50/50',
        payIn: [{ rate: '9,5%', range: '20.000 – 5.000.000 KRW' }],
        payOut: { rate: '3,5%', range: '20.000 – 5.000.000 KRW' },
      },
    ],
    settlement: 'T+0, USDT, min. 5.000 USDT',
    integration: H2H_PP,
    traffic: FTD,
  },
  {
    code: 'MN',
    name: 'Mongolia',
    currency: 'MNT',
    regionId: 'asia-timur',
    methods: [
      {
        name: 'Bank Transfer / QR deeplink QPay',
        payIn: [{ rate: '7,5% / 8%' }],
        payOut: { rate: '3%' },
      },
    ],
    limits: '3.500 – 25.000.000 MNT',
    settlement: T0,
    integration: H2H_PP,
    traffic: FTD,
  },
  {
    code: 'ID',
    name: 'Indonesia',
    currency: 'IDR',
    regionId: 'asia-tenggara',
    methods: [
      { name: 'DANA', detail: 'E-wallet', payIn: [{ rate: '2 – 3%' }] },
      { name: 'QRIS', payIn: [{ rate: '1,3%' }] },
      { name: 'Virtual Account', detail: 'Hingga 20 jt IDR', payIn: [{ rate: '2% + 4.000 IDR' }] },
      { name: 'Semua bank & e-wallet', payOut: { rate: '0,5% + 1.300 IDR' } },
    ],
    limits: '10.000 – 10.000.000 IDR',
    settlement: T0,
    integration: ['Host-to-host (H2H)', 'Payment Page', 'Payment Link'],
    traffic: FTD,
  },
  {
    code: 'SG',
    name: 'Singapura',
    currency: 'SGD',
    regionId: 'asia-tenggara',
    methods: [{ name: 'QR PayNow', payIn: [{ rate: '6,5%' }], payOut: { rate: '3%' } }],
    limits: '30 – 10.000 SGD',
    settlement: T0,
    integration: PP,
    traffic: FTD,
  },
  {
    code: 'TH',
    name: 'Thailand',
    currency: 'THB',
    regionId: 'asia-tenggara',
    methods: [
      {
        name: 'QR-code',
        detail: 'PromptPay mix',
        payIn: [{ rate: '4,5%' }],
        payOut: { rate: '1,5%', range: 'min. 12 THB' },
      },
    ],
    limits: '20 – 50.000 THB',
    settlement: T0,
    integration: PP,
    traffic: FTD,
  },
  {
    code: 'MY',
    name: 'Malaysia',
    currency: 'MYR',
    regionId: 'asia-tenggara',
    methods: [
      {
        name: "Bank Transfer, Touch 'n Go, DuitNow",
        payIn: [{ rate: '4%' }],
        payOut: { rate: '2%' },
      },
    ],
    limits: '30 – 20.000 MYR',
    settlement: T0,
    integration: PP,
    traffic: FTD,
  },
]
