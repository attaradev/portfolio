import { Person, WebSite, WithContext } from 'schema-dts'

const siteUrl = 'https://www.attara.dev'

const KNOWS_ABOUT = [
  'Platform Engineering',
  'Cloud Security',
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
  'PostgreSQL',
  'NATS JetStream',
  'Observability',
  'Site Reliability Engineering',
  'Fintech',
  'Technical Leadership',
]

const CREDENTIALS = [
  'AWS Certified Solutions Architect – Associate',
  'AWS Certified Developer – Associate',
  'AWS Certified Cloud Practitioner',
  'Kubernetes and Cloud Native Associate (KCNA)',
  'GitHub Copilot Certified',
  'Google Cybersecurity Professional Certificate',
  'Google IT Support Professional Certificate',
]

function getPersonStructuredData(): WithContext<Person> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: 'Mike Attara',
    givenName: 'Mike',
    familyName: 'Attara',
    url: siteUrl,
    image: `${siteUrl}/icon.png`,
    sameAs: [
      'https://github.com/attaradev',
      'https://linkedin.com/in/attaradev',
      'https://twitter.com/attaradev',
      'https://www.credly.com/users/attaradev',
    ],
    jobTitle: 'Cloud & Platform Engineer',
    worksFor: {
      '@type': 'Organization',
      name: 'Purple Wave Auction',
    },
    description:
      'Cloud & Platform Engineer building secure, resilient infrastructure on AWS and Kubernetes. AWS Community Builder (Security). Creator of Ditto, JetStream Bridge, and NatsPubsub.',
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
    description:
      'Cloud & Platform Engineer building secure, resilient infrastructure on AWS and Kubernetes. AWS Community Builder (Security).',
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
