'use client'

import { useEffect, useState } from 'react'

/**
 * The section being read: the last one whose top edge has crossed an activation
 * line ~30% down the viewport, or the final section once the page bottoms out.
 */
function findActiveSection(ids: string[]): string | null {
  const line = window.innerHeight * 0.3
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
  const present = ids.filter((id) => document.getElementById(id))
  if (atBottom && present.length > 0) return present[present.length - 1]
  const passed = present.filter((id) => document.getElementById(id)!.getBoundingClientRect().top <= line)
  return passed.length > 0 ? passed[passed.length - 1] : null
}

/** Tracks which of the given section ids is currently in view. */
export function useScrollSpy(ids: string[], enabled = true): string | null {
  const [activeId, setActiveId] = useState<string | null>(null)
  const key = ids.join('|')

  useEffect(() => {
    if (!enabled || key === '') return
    const sectionIds = key.split('|')

    let frame = 0
    const update = () => {
      frame = 0
      setActiveId(findActiveSection(sectionIds))
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [key, enabled])

  if (!enabled || activeId === null || !ids.includes(activeId)) return null
  return activeId
}
