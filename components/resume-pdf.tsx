import type { ReactNode } from 'react'
import { Document, Page, Text, View, Link, StyleSheet } from '@react-pdf/renderer'
import {
  resumeHeader,
  professionalSummary,
  coreCompetencies,
  resumeExperiences,
  openSource,
  technicalWriting,
  certifications,
  education,
  community,
} from '@/data/resume'

// Palette: slate for text, teal (#0f766e) for accents. Helvetica keeps the PDF ATS-readable.
const INK = '#0f172a'
const TEXT = '#334155'
const MUTED = '#64748b'
const ACCENT = '#0f766e'
const RULE = '#e2e8f0'

const styles = StyleSheet.create({
  page: {
    paddingTop: 36,
    paddingBottom: 36,
    paddingHorizontal: 44,
    fontFamily: 'Helvetica',
    fontSize: 9.75,
    lineHeight: 1.4,
    color: TEXT,
  },
  name: { fontSize: 22, lineHeight: 1.15, fontFamily: 'Helvetica-Bold', color: INK },
  title: { fontSize: 11, lineHeight: 1.3, fontFamily: 'Helvetica-Bold', color: ACCENT, marginTop: 2 },
  contactRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 6, color: MUTED },
  contactLink: { color: MUTED, textDecoration: 'none' },
  section: { marginTop: 12 },
  sectionTitle: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    color: INK,
    textTransform: 'uppercase',
    letterSpacing: 1,
    paddingBottom: 3,
    marginBottom: 6,
    borderBottomWidth: 0.75,
    borderBottomColor: RULE,
  },
  row: { flexDirection: 'row', marginBottom: 2 },
  rowLabel: { width: 108, fontFamily: 'Helvetica-Bold', color: INK },
  rowValue: { flex: 1 },
  item: { marginBottom: 8 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  itemTitle: { fontFamily: 'Helvetica-Bold', fontSize: 10, color: INK },
  itemMeta: { fontSize: 8.5, fontFamily: 'Helvetica', color: MUTED },
  itemCompany: { color: ACCENT, marginBottom: 2 },
  bulletItem: { flexDirection: 'row', marginBottom: 1.5 },
  bullet: { width: 10, color: ACCENT },
  bulletText: { flex: 1 },
  stack: { fontSize: 8.5, color: MUTED, marginTop: 1 },
  certRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 },
  link: { color: ACCENT, textDecoration: 'none' },
})

function BulletList({ items }: { items: string[] }) {
  return (
    <>
      {items.map((item) => (
        <View key={item} style={styles.bulletItem}>
          <Text style={styles.bullet}>•</Text>
          <Text style={styles.bulletText}>{item}</Text>
        </View>
      ))}
    </>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      {/* Keep a heading with at least the start of its content */}
      <Text style={styles.sectionTitle} minPresenceAhead={40}>
        {title}
      </Text>
      {children}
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
    <View>
      <Text style={styles.name}>{resumeHeader.name}</Text>
      <Text style={styles.title}>{resumeHeader.title}</Text>
      <View style={styles.contactRow}>
        {links.map((link) => (
          <Text key={link.src}>
            <Link src={link.src} style={styles.contactLink}>
              {link.label}
            </Link>
            {'  ·  '}
          </Text>
        ))}
        <Text>{resumeHeader.location}</Text>
      </View>
    </View>
  )
}

function Experience() {
  return (
    <Section title="Experience">
      {resumeExperiences.map((exp) => (
        <View key={`${exp.company}-${exp.period}`} style={styles.item} wrap={false}>
          <View style={styles.itemHeader}>
            <Text style={styles.itemTitle}>{exp.title}</Text>
            <Text style={styles.itemMeta}>{exp.period}</Text>
          </View>
          <Text style={styles.itemCompany}>
            {exp.company} · {exp.location}
          </Text>
          <BulletList items={exp.bullets} />
          {exp.technologies && <Text style={styles.stack}>{exp.technologies}</Text>}
        </View>
      ))}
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
          <Text>{professionalSummary}</Text>
        </Section>
        <Section title="Skills">
          {Object.entries(coreCompetencies).map(([category, skills]) => (
            <View key={category} style={styles.row}>
              <Text style={styles.rowLabel}>{category}</Text>
              <Text style={styles.rowValue}>{skills}</Text>
            </View>
          ))}
        </Section>
        <Experience />
        <Section title="Open source">
          <View style={styles.item} wrap={false}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemTitle}>
                {openSource.title} <Text style={styles.itemMeta}>· {openSource.role}</Text>
              </Text>
              <Link src={`https://${openSource.url}`} style={[styles.itemMeta, styles.link]}>
                {openSource.url}
              </Link>
            </View>
            <BulletList items={openSource.highlights} />
          </View>
        </Section>
        <Section title="Certifications">
          {certifications.map((cert) => (
            <View key={cert.name} style={styles.certRow}>
              <Text>{cert.name}</Text>
              <Text style={styles.itemMeta}>{cert.detail}</Text>
            </View>
          ))}
        </Section>
        <Section title="Education">
          <Text>
            {education.degree}, {education.institution}, {education.location}
          </Text>
        </Section>
        <Section title="Community and writing">
          <BulletList items={[...community, `Writing at blog.attara.dev: ${technicalWriting.topics.join(' · ')}`]} />
        </Section>
      </Page>
    </Document>
  )
}
