import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { notFound } from 'next/navigation'
import { GoogleTranslate } from '@/components/google-translate'
import { SmoothScroll } from '@/components/smooth-scroll'
import { LOCALE_CODES, getTranslateTarget, isLocale } from '@/lib/i18n'
import '../globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const dynamicParams = false

export function generateStaticParams() {
  return LOCALE_CODES.map((lang) => ({ lang }))
}

export const metadata: Metadata = {
  title: 'CODA — Gerbang Pembayaran Global Tanpa Batas',
  description:
    'CODA membuka akses pembayaran penuh bagi platform hiburan digital dan e-commerce lintas negara di 33 negara dan 19 wilayah.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#000000',
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ lang: string }>
}>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const target = getTranslateTarget(lang)

  return (
    // Google Translate rewrites lang/class on <html> after hydration.
    <html lang="id" className={`${inter.variable} bg-background`} suppressHydrationWarning>
      <body className="antialiased">
        <SmoothScroll />
        {children}
        <GoogleTranslate target={target} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
