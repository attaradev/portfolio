import type { ReactNode } from 'react'
import { Document, Font, Page, Text, View, Link, StyleSheet } from '@react-pdf/renderer'
import {
  resumeHeader,
  professionalSummary,
  coreCompetencies,
  resumeEmployers,
  openSource,
  technicalWriting,
  certifications,
  education,
  community,
} from '@/data/resume'
import { employerSpan, formatPeriod } from '@/data/experience'

// Matches the site in its light theme: Geist and Geist Mono, a narrow
// label column, terracotta dashes. Fonts are static cuts in public/fonts (see brand/fonts.py).
// In the browser they load from the site; when rendered in Node they load from disk.
const FONT_BASE = globalThis.location ? '/fonts' : `${process.cwd()}/public/fonts`

Font.register({
  family: 'Geist',
  fonts: [
    { src: `${FONT_BASE}/geist-400.ttf`, fontWeight: 400 },
    { src: `${FONT_BASE}/geist-500.ttf`, fontWeight: 500 },
    { src: `${FONT_BASE}/geist-600.ttf`, fontWeight: 600 },
  ],
})
Font.register({ family: 'Geist Mono', src: `${FONT_BASE}/mono-400.ttf` })
// Keep words whole instead of hyphenating them.
Font.registerHyphenationCallback((word) => [word])

// The site's light-theme tokens in hex
const INK = '#11171b'
const BODY = '#2b3237'
const MUTED = '#555c61'
const FAINT = '#80878c'
const ACCENT = '#9e4421'
const RULE = '#e3e6e8'

const styles = StyleSheet.create({
  page: {
    paddingTop: 34,
    paddingBottom: 34,
    paddingHorizontal: 40,
    fontFamily: 'Geist',
    fontSize: 8.75,
    lineHeight: 1.45,
    color: MUTED,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', paddingBottom: 12 },
  name: { fontSize: 20, lineHeight: 1.15, fontWeight: 600, color: INK },
  title: { fontSize: 11, lineHeight: 1.3, color: ACCENT, marginTop: 2 },
  location: { fontSize: 8, marginTop: 4 },
  contacts: { alignItems: 'flex-end' },
  mono: { fontFamily: 'Geist Mono', fontSize: 7.5 },
  contactLink: { fontFamily: 'Geist Mono', fontSize: 7.5, color: MUTED, textDecoration: 'none', lineHeight: 1.6 },
  section: { flexDirection: 'row', borderTopWidth: 0.75, borderTopColor: RULE, paddingVertical: 9 },
  label: {
    width: 84,
    paddingTop: 1.5,
    // No letter-spacing: text extraction would read it as "S U M M A R Y"
    fontSize: 7,
    textTransform: 'uppercase',
    color: MUTED,
  },
  content: { flex: 1 },
  row: { flexDirection: 'row', marginBottom: 2.5 },
  rowLabel: { width: 104, fontWeight: 500, color: INK },
  rowValue: { flex: 1 },
  item: { marginBottom: 9 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  itemTitle: { fontSize: 9.5, fontWeight: 600, color: INK },
  itemMeta: { fontFamily: 'Geist Mono', fontSize: 7.25, color: MUTED },
  company: { marginTop: 0.5, marginBottom: 3 },
  roleHeader: { marginTop: 3, marginBottom: 1.5 },
  roleTitle: { fontWeight: 500, color: INK },
  bulletItem: { flexDirection: 'row', marginBottom: 1.5 },
  dash: { width: 11, color: ACCENT, fontWeight: 600 },
  bulletText: { flex: 1, color: BODY },
  stack: { fontFamily: 'Geist Mono', fontSize: 7, color: FAINT, marginTop: 3 },
  inline: { flexDirection: 'row', alignItems: 'baseline' },
  role: { marginLeft: 6 },
  link: { fontFamily: 'Geist Mono', fontSize: 7.5, color: ACCENT, marginTop: 3 },
  strong: { fontWeight: 500, color: INK },
})

function DashList({ items }: { items: string[] }) {
  return (
    <>
      {items.map((item) => (
        <View key={item} style={styles.bulletItem}>
          <Text style={styles.dash}>–</Text>
          <Text style={styles.bulletText}>{item}</Text>
        </View>
      ))}
    </>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section} minPresenceAhead={36}>
      <Text style={styles.label}>{title}</Text>
      <View style={styles.content}>{children}</View>
    </View>
  )
}

function Header() {
  const { contact } = resumeHeader
  const links = [
    { label: contact.email, src: `mailto:${contact.email}` },
    { label: contact.website, src: `https://${contact.website}` },
    { label: contact.github, src: `https://${contact.github}` },
    { label: contact.linkedin, src: `https://${contact.linkedin}` },
  ]
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.name}>{resumeHeader.name}</Text>
        <Text style={styles.title}>{resumeHeader.title}</Text>
        <Text style={styles.location}>{resumeHeader.location}</Text>
      </View>
      <View style={styles.contacts}>
        {links.map((link) => (
          <Link key={link.src} src={link.src} style={styles.contactLink}>
            {link.label}
          </Link>
        ))}
      </View>
    </View>
  )
}

type ResumeEmployer = (typeof resumeEmployers)[number]

/** 'Purple Wave Auction (contract via DevOps Africa)'; plain company otherwise. */
function companyName(employer: ResumeEmployer) {
  if (!employer.via) return employer.company
  const kind = employer.employmentType === 'Contract' ? 'contract ' : ''
  return `${employer.company} (${kind}via ${employer.via})`
}

/** Contract engagements without an agency say so beside the dates, as before. */
function employerMeta(employer: ResumeEmployer, period: string) {
  return employer.employmentType === 'Contract' && !employer.via ? `${period} · Contract` : period
}

/** One employer: a single role reads title-first as before; several roles share one company heading
 * (with the location on it, so grouping costs no extra lines). */
function EmployerItem({ employer }: { employer: ResumeEmployer }) {
  const [first] = employer.roles
  const single = employer.roles.length === 1
  const where = [companyName(employer), employer.location].filter(Boolean).join(' · ')
  return (
    <View style={styles.item} wrap={false}>
      <View style={styles.itemHeader}>
        <Text style={styles.itemTitle}>{single ? first.title : where}</Text>
        <Text style={styles.itemMeta}>
          {employerMeta(employer, single ? formatPeriod(first) : employerSpan(employer))}
        </Text>
      </View>
      {single && <Text style={styles.company}>{where}</Text>}
      {employer.roles.map((role) => (
        <View key={role.start}>
          {!single && (
            <View style={[styles.itemHeader, styles.roleHeader]}>
              <Text style={styles.roleTitle}>{role.title}</Text>
              <Text style={styles.itemMeta}>{formatPeriod(role)}</Text>
            </View>
          )}
          <DashList items={role.resume.bullets} />
          <Text style={styles.stack}>{role.resume.technologies}</Text>
        </View>
      ))}
    </View>
  )
}

function Experience() {
  return (
    <Section title="Experience">
      {resumeEmployers.map((employer) => (
        <EmployerItem key={employer.company} employer={employer} />
      ))}
    </Section>
  )
}

function OpenSource() {
  return (
    <Section title="Open source">
      <View wrap={false}>
        <View style={styles.inline}>
          <Text style={styles.itemTitle}>{openSource.title}</Text>
          <Text style={styles.role}>{openSource.role}</Text>
        </View>
        <Text style={styles.company}>{openSource.description}</Text>
        <DashList items={openSource.highlights} />
        <Link src={`https://${openSource.url}`} style={styles.link}>
          {openSource.url}
        </Link>
      </View>
    </Section>
  )
}

// Keep this to two A4 pages at most: check the render after changing data/resume.ts.
export default function ResumePDF() {
  return (
    <Document title={`${resumeHeader.name} – Resume`} author={resumeHeader.name}>
      <Page size="A4" style={styles.page}>
        <Header />
        <Section title="Summary">
          <DashList items={professionalSummary()} />
        </Section>
        <Section title="Competencies">
          {Object.entries(coreCompetencies).map(([category, skills]) => (
            <View key={category} style={styles.row}>
              <Text style={styles.rowLabel}>{category}</Text>
              <Text style={styles.rowValue}>{skills}</Text>
            </View>
          ))}
        </Section>
        <Experience />
        <OpenSource />
        <Section title="Writing">
          <Text style={styles.company}>{technicalWriting.description}</Text>
          <DashList items={technicalWriting.topics} />
        </Section>
        <Section title="Certifications">
          {certifications.map((cert) => (
            <Text key={cert.name} style={styles.row}>
              <Text style={styles.strong}>{cert.name}</Text> · {cert.detail}
            </Text>
          ))}
        </Section>
        <Section title="Education">
          <Text style={styles.strong}>{education.degree}</Text>
          <Text>
            {education.institution} · {education.location}
          </Text>
        </Section>
        <Section title="Community">
          <DashList items={community} />
        </Section>
      </Page>
    </Document>
  )
}
