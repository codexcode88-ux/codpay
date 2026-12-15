import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { DualCta } from '@/components/dual-cta'
import { SecurityHero } from '@/components/keamanan/security-hero'
import { LocalNav } from '@/components/keamanan/local-nav'
import { SecurityCertifications } from '@/components/keamanan/security-certifications'
import { SecurityFunds } from '@/components/keamanan/security-funds'
import { SecurityIdentity } from '@/components/keamanan/security-identity'
import { SecurityApi } from '@/components/keamanan/security-api'
import { SecurityFds } from '@/components/keamanan/security-fds'
import { SecurityCardData } from '@/components/keamanan/security-card-data'
import { SecurityJourney } from '@/components/keamanan/security-journey'
import { SecurityBenefits } from '@/components/keamanan/security-benefits'

export const metadata: Metadata = {
  title: 'Keamanan — CODA Global Payments',
  description:
    'Bagaimana CODA melindungi deposit, withdraw, akun, dan API Payin dengan MFA, Fraud Detection berbasis AI/ML, Tokenization, 3D Secure, serta sertifikasi PCI DSS Level 1 v4.0, ISO/IEC 27001, dan SOC 2 Type II.',
}

export default function KeamananPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <SecurityHero />
        <LocalNav />
        <SecurityCertifications />
        <SecurityFunds />
        <SecurityIdentity />
        <SecurityApi />
        <SecurityFds />
        <SecurityCardData />
        <SecurityJourney />
        <SecurityBenefits />
        <DualCta />
      </main>
      <SiteFooter />
    </>
  )
}
