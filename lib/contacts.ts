export type DepartmentId = 'abuse' | 'sales' | 'business' | 'support'

export type EmailContact = {
  id: DepartmentId
  label: string
  email: string
  description: string
  image: string
  imageAlt: string
}

export const EMAIL_CONTACTS: EmailContact[] = [
  {
    id: 'abuse',
    label: 'Abuse',
    email: 'abuse@codanet.co',
    description: 'Laporkan penipuan, penyalahgunaan, atau aktivitas mencurigakan.',
    image: '/images/kontak-abuse.png',
    imageAlt: 'Perisai krom',
  },
  {
    id: 'sales',
    label: 'Sales',
    email: 'sales@codanet.co',
    description: 'Tarif, paket, dan cara memulai menerima pembayaran.',
    image: '/images/kontak-sales.png',
    imageAlt: 'Grafik batang krom yang menanjak',
  },
  {
    id: 'business',
    label: 'Business',
    email: 'business@codanet.co',
    description: 'Kemitraan strategis, integrasi, dan kerja sama korporat.',
    image: '/images/kontak-business.png',
    imageAlt: 'Dua cincin krom yang saling terkait',
  },
  {
    id: 'support',
    label: 'Support',
    email: 'support@codanet.co',
    description: 'Bantuan teknis, status transaksi, dan akun merchant.',
    image: '/images/kontak-support.png',
    imageAlt: 'Headset krom dengan mikrofon',
  },
]

export const MESSAGING_CONTACTS = [
  {
    id: 'telegram',
    label: 'Telegram',
    value: '@baranovo1',
    href: 'https://t.me/baranovo1',
    description: 'Respons cepat untuk pertanyaan singkat.',
    image: '/images/kontak-telegram.png',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+1 (289) 447-7395',
    href: 'https://wa.me/12894477395',
    description: 'Chat langsung dengan tim kami.',
    image: '/images/kontak-whatsapp.png',
  },
] as const

export const OFFICE_ADDRESS_LINES = [
  '737, Taman, Laluan Hulu Bercham 1,',
  'Bandar Baru Putra, 31400 Ipoh,',
  'Perak, Malaysia',
]

export const OFFICE_ADDRESS =
  '737, Taman, Laluan Hulu Bercham 1, Bandar Baru Putra, 31400 Ipoh, Perak, Malaysia'

export const OFFICE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE_ADDRESS)}`
