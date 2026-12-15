'use client'

import { useEffect } from 'react'
import { GOOGTRANS_COOKIE, SOURCE_LANGUAGE } from '@/lib/i18n'

const SCRIPT_ID = 'google-translate-script'
const CALLBACK = 'googleTranslateElementInit'
const ELEMENT_ID = 'google_translate_element'

type TranslateWindow = Window & {
  [CALLBACK]?: () => void
  google?: {
    translate?: {
      TranslateElement: new (options: Record<string, unknown>, elementId: string) => unknown
    }
  }
}

function cookieDomains() {
  const host = window.location.hostname
  const parts = host.split('.')
  const domains = ['', host, `.${host}`]
  if (parts.length > 2) domains.push(`.${parts.slice(-2).join('.')}`)
  return domains
}

function setGoogTrans(value: string) {
  document.cookie = `${GOOGTRANS_COOKIE}=${value}; path=/; SameSite=Lax`
}

function clearGoogTrans() {
  for (const domain of cookieDomains()) {
    const domainAttr = domain ? `; domain=${domain}` : ''
    document.cookie = `${GOOGTRANS_COOKIE}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT${domainAttr}`
  }
}

let domPatched = false

/**
 * Google Translate swaps text nodes for <font> wrappers behind React's back, which makes React throw
 * when it later removes or reorders those nodes. Tolerating the mismatch keeps the page interactive.
 */
function patchDomForTranslation() {
  if (domPatched) return
  domPatched = true

  const originalRemoveChild = Node.prototype.removeChild
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child
    return originalRemoveChild.call(this, child) as T
  }

  const originalInsertBefore = Node.prototype.insertBefore
  Node.prototype.insertBefore = function <T extends Node>(this: Node, newNode: T, referenceNode: Node | null): T {
    if (referenceNode && referenceNode.parentNode !== this) return newNode
    return originalInsertBefore.call(this, newNode, referenceNode) as T
  }
}

/** Selects the target language in Google's hidden combo box when the cookie alone did not trigger it. */
function ensureTranslated(target: string) {
  let attempts = 0
  const timer = window.setInterval(() => {
    attempts += 1
    const combo = document.querySelector<HTMLSelectElement>('select.goog-te-combo')
    if (combo && combo.options.length > 1) {
      if (combo.value !== target) {
        combo.value = target
        combo.dispatchEvent(new Event('change'))
      }
      window.clearInterval(timer)
    } else if (attempts > 40) {
      window.clearInterval(timer)
    }
  }, 250)
}

function loadScript(target: string) {
  const win = window as TranslateWindow
  win[CALLBACK] = () => {
    const TranslateElement = win.google?.translate?.TranslateElement
    if (!TranslateElement) return
    new TranslateElement({ pageLanguage: SOURCE_LANGUAGE, autoDisplay: false }, ELEMENT_ID)
    ensureTranslated(target)
  }

  if (document.getElementById(SCRIPT_ID)) return
  const script = document.createElement('script')
  script.id = SCRIPT_ID
  script.async = true
  script.src = `https://translate.google.com/translate_a/element.js?cb=${CALLBACK}`
  document.body.appendChild(script)
}

export function GoogleTranslate({ target }: { target: string | null }) {
  useEffect(() => {
    if (!target) {
      clearGoogTrans()
      return
    }

    setGoogTrans(`/${SOURCE_LANGUAGE}/${target}`)
    patchDomForTranslation()

    const schedule = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1))
    const cancel = window.cancelIdleCallback ?? window.clearTimeout
    const handle = schedule(() => loadScript(target))
    return () => cancel(handle)
  }, [target])

  if (!target) return null
  return <div id={ELEMENT_ID} aria-hidden="true" />
}
