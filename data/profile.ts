/**
 * Positioning shared by every page: sidebar, hero, resume, metadata and structured data.
 * Change the role or location here, not in components.
 */
/** Start of the first software role (Complete Farmer, May 2019). */
const careerStart = new Date('2019-05-01T00:00:00Z')

/** Whole years shipping software at `now`. Pages count it in the visitor's browser (components/years.tsx). */
export function yearsShipping(now: Date = new Date()): number {
  const anniversary = new Date(careerStart)
  anniversary.setUTCFullYear(now.getUTCFullYear())
  const years = now.getUTCFullYear() - careerStart.getUTCFullYear()
  return now < anniversary ? years - 1 : years
}

export const profile = {
  name: 'Mike Attara',
  role: 'Software & Platform Engineer',
  /** One line for search results and link previews. Static tags, so the year count is the build-time value. */
  summary: `Software and platform engineer: I design, build, ship and run software, from web apps and APIs to the AWS and Kubernetes platform they run on. ${yearsShipping()}+ years shipping software. AWS Community Builder (Security).`,
  location: 'Accra, Ghana · GMT · Remote',
}
