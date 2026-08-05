import { useEffect, useState } from 'react'

export type ConsentStatus = 'accepted' | 'rejected' | null

const STORAGE_KEY = 'nettario-cookie-consent'
const CONSENT_EVENT = 'nettario-consent-change'

function isConsentStatus(value: string | null): value is 'accepted' | 'rejected' {
  return value === 'accepted' || value === 'rejected'
}

export function getStoredConsent(): ConsentStatus {
  const value = window.localStorage.getItem(STORAGE_KEY)
  return isConsentStatus(value) ? value : null
}

export function setStoredConsent(status: 'accepted' | 'rejected') {
  window.localStorage.setItem(STORAGE_KEY, status)
  window.dispatchEvent(new Event(CONSENT_EVENT))
}

/**
 * Tracks the visitor's cookie-consent choice, reactively. Returns `null`
 * until they've made a choice. Non-essential scripts (ad personalization,
 * analytics) should check this before loading — see AdContainer for where
 * that gate needs to go once real ad scripts are wired up.
 */
export function useCookieConsent(): ConsentStatus {
  const [consent, setConsent] = useState<ConsentStatus>(() => getStoredConsent())

  useEffect(() => {
    function handleChange() {
      setConsent(getStoredConsent())
    }
    window.addEventListener(CONSENT_EVENT, handleChange)
    window.addEventListener('storage', handleChange)
    return () => {
      window.removeEventListener(CONSENT_EVENT, handleChange)
      window.removeEventListener('storage', handleChange)
    }
  }, [])

  return consent
}
