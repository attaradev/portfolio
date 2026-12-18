'use client'

import { useEffect, type RefObject } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'

function visibleFocusables(root: HTMLElement) {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null)
}

/** Wrap Tab focus at the ends of the cycle. */
function wrapFocus(e: KeyboardEvent, cycle: HTMLElement[]) {
  const first = cycle[0]
  const last = cycle[cycle.length - 1]
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}

/**
 * While `active`, moves focus into `ref` and keeps Tab cycling within it.
 * `includeId` names an element outside the container (e.g. the toggle button)
 * that stays part of the cycle.
 */
export function useFocusTrap(ref: RefObject<HTMLElement | null>, active: boolean, includeId?: string) {
  useEffect(() => {
    const root = ref.current
    if (!active || !root) return
    visibleFocusables(root)[0]?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const outside = includeId ? document.getElementById(includeId) : null
      const cycle = outside ? [outside, ...visibleFocusables(root)] : visibleFocusables(root)
      if (cycle.length > 0) wrapFocus(e, cycle)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [ref, active, includeId])
}
