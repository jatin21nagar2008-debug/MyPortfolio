import { useCallback, useEffect, useState } from 'react'

const OWNER_STORAGE_KEY = 'jatin_portfolio_owner_mode_v1'
export const OWNER_PASSCODE = '7489'

function isLocalHost() {
  const host = window.location.hostname
  return host === 'localhost' || host === '127.0.0.1' || host === '::1'
}

function readInitialOwnerState() {
  try {
    const params = new URLSearchParams(window.location.search)
    const ownerParam = params.get('owner')
    if (ownerParam === 'jatin7489') {
      window.localStorage.setItem(OWNER_STORAGE_KEY, 'true')
      params.delete('owner')
      const cleanSearch = params.toString()
      const cleanUrl = `${window.location.pathname}${cleanSearch ? `?${cleanSearch}` : ''}${window.location.hash}`
      window.history.replaceState({}, '', cleanUrl)
      return true
    }
    if (ownerParam === 'off') {
      window.localStorage.removeItem(OWNER_STORAGE_KEY)
      params.delete('owner')
      const cleanSearch = params.toString()
      const cleanUrl = `${window.location.pathname}${cleanSearch ? `?${cleanSearch}` : ''}${window.location.hash}`
      window.history.replaceState({}, '', cleanUrl)
      return false
    }
    if (isLocalHost()) {
      return true
    }
    return window.localStorage.getItem(OWNER_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

/**
 * Shows skill-management controls automatically on Jatin's local dev machine
 * (localhost / 127.0.0.1) while keeping them hidden from public visitors on
 * live hosting unless unlocked on Jatin's device (?owner=jatin7489 or passcode).
 */
export function useOwnerMode() {
  const [isOwner, setIsOwner] = useState(readInitialOwnerState)
  const [unlockPromptOpen, setUnlockPromptOpen] = useState(false)

  const enableOwner = useCallback(() => {
    try {
      window.localStorage.setItem(OWNER_STORAGE_KEY, 'true')
    } catch {
      // Ignore storage errors
    }
    setIsOwner(true)
    setUnlockPromptOpen(false)
  }, [])

  const disableOwner = useCallback(() => {
    try {
      window.localStorage.removeItem(OWNER_STORAGE_KEY)
    } catch {
      // Ignore storage errors
    }
    setIsOwner(false)
    setUnlockPromptOpen(false)
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault()
        if (isOwner) {
          disableOwner()
        } else {
          setUnlockPromptOpen(true)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOwner, disableOwner])

  return {
    isOwner,
    unlockPromptOpen,
    setUnlockPromptOpen,
    enableOwner,
    disableOwner,
  }
}
