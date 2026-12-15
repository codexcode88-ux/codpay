import { NextResponse, type NextRequest } from 'next/server'
import { DEFAULT_LOCALE, GOOGTRANS_COOKIE, SOURCE_LANGUAGE, getTranslateTarget, isLocale } from '@/lib/i18n'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const firstSegment = pathname.split('/')[1]

  if (isLocale(firstSegment)) {
    const response = NextResponse.next()
    const target = getTranslateTarget(firstSegment)
    if (target) {
      response.cookies.set(GOOGTRANS_COOKIE, `/${SOURCE_LANGUAGE}/${target}`, { path: '/', sameSite: 'lax' })
    } else {
      response.cookies.delete(GOOGTRANS_COOKIE)
    }
    return response
  }

  // Unprefixed routes are served as the default Indonesian locale without changing the visible URL.
  const url = request.nextUrl.clone()
  url.pathname = `/${DEFAULT_LOCALE}${pathname === '/' ? '' : pathname}`
  const response = NextResponse.rewrite(url)
  response.cookies.delete(GOOGTRANS_COOKIE)
  return response
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|images|.*\\..*).*)'],
}
