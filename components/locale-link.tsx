'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps } from 'react'
import { localizeHref, splitLocalePath } from '@/lib/i18n'

export function useLocalePath() {
  const pathname = usePathname() ?? '/'
  return splitLocalePath(pathname)
}

type LocaleLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & { href: string }

/** next/link that keeps the visitor inside their current language prefix (/en, /th, ...). */
export function LocaleLink({ href, ...props }: LocaleLinkProps) {
  const { prefix } = useLocalePath()
  return <Link href={localizeHref(href, prefix)} {...props} />
}
