'use client'

import { useSyncExternalStore } from 'react'

import { yearsShipping } from '@/data/profile'

// The static HTML carries the count at build time; once loaded, the visitor's own date takes over,
// so the number rolls over each May without a redeploy.
const builtYears = yearsShipping(new Date(process.env.BUILD_DATE ?? Date.now()))
const subscribe = () => () => {}

/** "7+ years", or "7+" with `unit={false}`, counted on the visitor's date. */
export default function Years({ unit = true }: { unit?: boolean }) {
  const years = useSyncExternalStore(
    subscribe,
    () => yearsShipping(),
    () => builtYears
  )
  return (
    <>
      {years}+{unit && ' years'}
    </>
  )
}
