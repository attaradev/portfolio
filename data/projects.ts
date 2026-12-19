import type { Project, ExternalContribution } from '@/types/content'

export const projectsIntro = {
  headline: 'Projects',
  description: 'Platform tools, NATS messaging libraries and security utilities.',
}

export const projects: Project[] = [
  {
    name: 'Ditto',
    tagline: 'A disposable copy of your database for every developer and CI job',
    description:
      'A Go CLI and shared host that restores isolated copies from production-shaped data, so real customer data stays off laptops and out of CI logs.',
    language: 'Go',
    tags: ['Developer Experience', 'Data Security', 'PII Scrubbing', 'OIDC', 'Docker', 'CI/CD'],
    repoUrl: 'https://github.com/attaradev/ditto',
    packages: ['Homebrew', 'deb/rpm/apk', 'Go, Python & TypeScript SDKs'],
    highlights: [
      'Personal data scrubbed at dump time, before any copy is made',
      'The shared host keeps dumps fresh and refills warm copies on its own',
      'OIDC or token auth for team hosts',
    ],
    featured: true,
  },
  {
    name: 'JetStream Bridge',
    tagline: 'Reliable NATS messaging for Rails',
    description:
      'Built on NATS JetStream, with dead-letter queues, stream setup that checks for overlapping subjects, and a mock NATS so tests need no infrastructure.',
    language: 'Ruby',
    tags: ['Event-Driven', 'Outbox Pattern', 'Idempotency', 'Rails', 'NATS'],
    repoUrl: 'https://github.com/attaradev/jetstream_bridge',
    packages: ['RubyGems'],
    highlights: [
      'Outbox and inbox, so events survive a crash and duplicates are skipped',
      'Runs with restricted NATS permissions (auto_provision=false), with a guide',
      'Rails generators, migrations and a health check included',
    ],
  },
  {
    name: 'NatsPubsub',
    tagline: 'Declarative pub/sub for NATS JetStream in Ruby and TypeScript',
    description: 'Durable pull consumers, middleware, wildcard topics and automatic stream setup.',
    language: 'Ruby · TypeScript',
    tags: ['Messaging', 'Distributed Systems', 'Cross-Language', 'NATS'],
    repoUrl: 'https://github.com/attaradev/nats-pubsub',
    docsUrl: 'https://attaradev.github.io/nats-pubsub/',
    packages: ['RubyGems', 'npm'],
    highlights: [
      'The same behaviour in the Ruby and TypeScript versions',
      'Dead-letter queue, retries with exponential backoff, and schema validation',
      'Docs cover Kubernetes deployment and performance tuning',
    ],
  },
  {
    name: 'AV Scanner',
    tagline: 'Checks GitHub organisations for a supply-chain compromise',
    description:
      'A security CLI I wrote after the 2026 axios npm supply-chain attack. It flags known-bad versions and indicators of compromise in commits and pull requests, with first-seen dates and risk levels.',
    language: 'Python',
    tags: ['Security', 'Supply Chain', 'Incident Response', 'GitHub'],
    repoUrl: 'https://github.com/attaradev/av-scanner',
    highlights: [
      'Scans single repos, whole organisations, or repos filtered by custom property, private ones included',
      'Skips repos that cannot be affected, using language stats and lockfiles, down to nested packages',
      'Markdown reports listing each match and how to fix it',
    ],
  },
  {
    name: 'ScribeCloud',
    tagline: 'A serverless translation service on AWS, all in Terraform',
    description:
      'Modules for S3, Lambda, IAM and API Gateway, and a CLI that handles Cognito sign-in and caches tokens. A small, complete example of least-privilege IAM and managed sign-in on AWS.',
    language: 'Terraform · HCL',
    tags: ['AWS', 'Terraform', 'IAM', 'Cognito', 'Serverless'],
    repoUrl: 'https://github.com/attaradev/scribecloud',
    highlights: [
      'One Terraform module per service, each with least-privilege IAM roles',
      'An API Gateway HTTP API protected by a Cognito JWT authorizer',
    ],
  },
  {
    name: 'Dotfiles',
    tagline: 'My macOS setup, reproducible and secure by default',
    description: 'Everything lives in version control and installs with one command.',
    language: 'Shell',
    tags: ['Automation', 'Security Defaults', 'CI'],
    repoUrl: 'https://github.com/attaradev/dotfiles',
    highlights: ['Install tested in CI on every change', 'Secure defaults from the start'],
  },
]

export const externalContributions: ExternalContribution[] = [
  {
    project: 'floci-io/floci',
    description:
      "In this open-source local AWS emulator, added an option to turn off k3s's built-in CNI in the emulated EKS cluster, so a real CNI such as Cilium can run. Merged 2026.",
    url: 'https://github.com/floci-io/floci/pull/1793',
  },
  {
    project: 'CSFrequency/react-firebase-hooks',
    description: 'Removed duplicated state handling in the hooks by moving cleanup into a finally block. Merged 2021.',
    url: 'https://github.com/CSFrequency/react-firebase-hooks/pull/166',
  },
  {
    project: 'Expensify/App',
    description:
      'GitHub Actions for the release process: an action that marks pull requests as deployed, a manual-review request when an automerge hits a conflict, and caching for node_modules, gems and pods in CI. Merged 2021.',
    url: 'https://github.com/Expensify/App/pulls?q=is%3Apr+author%3Aattaradev+is%3Amerged',
  },
  {
    project: 'pytest-dev/pytest-nunit',
    description: "Added each test's docstring as its label in NUnit reports. Merged 2019.",
    url: 'https://github.com/pytest-dev/pytest-nunit/pull/27',
  },
  {
    project: 'gatsbyjs/gatsby',
    description: 'Paired with a maintainer on breadcrumb navigation for the documentation site. Merged 2019.',
    url: 'https://github.com/gatsbyjs/gatsby/pull/15165',
  },
  {
    project: 'react/create-react-app',
    description: 'Documented why it installs everything as a dependency. Merged 2019.',
    url: 'https://github.com/react/create-react-app/pull/6082',
  },
  {
    project: 'facebook/docusaurus',
    description: 'Documentation updates: projects added to the user showcase and an updated logo. Merged 2018–2019.',
    url: 'https://github.com/meta/docusaurus/pulls?q=is%3Apr+author%3Aattaradev+is%3Amerged',
  },
  {
    project: 'nodejs',
    description: 'Joined the package-maintenance and website-redesign teams and contributed documentation. 2018–2019.',
    url: 'https://github.com/search?q=author%3Aattaradev+org%3Anodejs+is%3Apr+is%3Amerged&type=pullrequests',
  },
]
