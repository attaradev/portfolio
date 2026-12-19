import { Person, WebSite, WithContext } from 'schema-dts'

import { earnedCertifications } from '@/data/about'
import { profile } from '@/data/profile'

const siteUrl = 'https://www.attara.dev'

const KNOWS_ABOUT = [
  'Software Engineering',
  'Software Architecture',
  'Frontend Development',
  'Backend Development',
  'Platform Engineering',
  'Cloud Security',
  'Cybersecurity',
  'DevSecOps',
  'Infrastructure as Code',
  'Terraform',
  'AWS',
  'Kubernetes',
  'IAM',
  'Supply Chain Security',
  'Event-Driven Systems',
  'Microservices',
  'Go',
  'Ruby on Rails',
  'TypeScript',
  'Node.js',
  'NestJS',
  'React',
  'Next.js',
  'PostgreSQL',
  'NATS JetStream',
  'Observability',
  'Site Reliability Engineering',
  'Fintech',
  'Technical Leadership',
]

const CREDENTIALS = earnedCertifications.map((cert) => cert.title)

function getPersonStructuredData(): WithContext<Person> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: 'Mike Attara',
    givenName: 'Mike',
    familyName: 'Attara',
    url: siteUrl,
    image: `${siteUrl}/profile.jpg`,
    sameAs: [
      'https://github.com/attaradev',
      'https://linkedin.com/in/attaradev',
      'https://twitter.com/attaradev',
      'https://attara.medium.com',
      'https://www.credly.com/users/attaradev',
    ],
    jobTitle: profile.role,
    worksFor: {
      '@type': 'Organization',
      name: 'Purple Wave Auction',
    },
    description: profile.summary,
    email: 'mike@attara.dev',
    knowsAbout: KNOWS_ABOUT,
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'University of Cape Coast',
    },
    memberOf: {
      '@type': 'Organization',
      name: 'AWS Community Builders',
      url: 'https://builder.aws.com/community/community-builders',
    },
    hasCredential: CREDENTIALS.map((name) => ({
      '@type': 'EducationalOccupationalCredential',
      name,
      credentialCategory: 'certification',
    })),
  }
}

function getWebSiteStructuredData(): WithContext<WebSite> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: 'Mike Attara',
    url: siteUrl,
    description: profile.summary,
    author: {
      '@id': `${siteUrl}/#person`,
    },
    publisher: {
      '@id': `${siteUrl}/#person`,
    },
    inLanguage: 'en-US',
  }
}

export function generateStructuredDataScript(
  data: WithContext<Person> | WithContext<WebSite> | Array<WithContext<Person> | WithContext<WebSite>>
): string {
  return JSON.stringify(data)
}

// Combined structured data for the homepage
export function getHomepageStructuredData(): Array<WithContext<Person> | WithContext<WebSite>> {
  return [getPersonStructuredData(), getWebSiteStructuredData()]
}
