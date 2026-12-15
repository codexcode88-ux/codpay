import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import {
  ContactFormSection,
  DirectContacts,
  KontakHero,
  KontakLocalNav,
  OfficeSection,
} from '@/components/kontak/kontak-sections'

export const metadata: Metadata = {
  title: 'Kontak — CODA Global Payments',
  description:
    'Hubungi tim CODA untuk sales, kemitraan bisnis, dukungan teknis, atau laporan penyalahgunaan. Email, Telegram, WhatsApp, dan alamat kantor di Ipoh, Malaysia.',
}

export default function KontakPage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-12">
        <KontakLocalNav />
        <KontakHero />
        <DirectContacts />
        <ContactFormSection />
        <OfficeSection />
      </main>
      <SiteFooter />
    </>
  )
}
