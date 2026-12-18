import type { CaseStudy } from '@/types/content'

/*
 * Keep these factual. Figures must be backed by data/experience.ts, data/resume.ts, or a
 * public source (RubyGems, GitHub releases). Employer and client work is anonymous: no
 * company, product, internal system, team or person names, no vendor stack beyond what
 * the resume lists, no security weaknesses or unfinished fixes, and nothing claimed live
 * that shipped behind a flag. Results written "Label: before → after" render as a
 * before/after table.
 */

export const caseStudiesIntro = {
  headline: 'Case Studies',
  description:
    'Problems in more depth: what was broken, what constrained the fix, and the decisions I made. Company and internal details are left out.',
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'central-sign-in',
    navLabel: 'Central sign-in',
    title: 'Moving a platform’s services onto one sign-in, enforced at the gateway',
    outcome:
      'Moved services, one route at a time, from checking tokens themselves to one OAuth2 provider with checks at the API gateway, without a big-bang cutover',
    context:
      'A marketplace platform runs its services on Kubernetes in AWS. Each service checked tokens in its own way, an older application still owned customer accounts, and an internal app for employees needed sign-in through a corporate identity provider.',
    problem: [
      'Token checks were spread across services, with no single place to enforce issuer, audience and permission rules',
      'Old and new sessions had to work side by side while services moved over',
      'Rotating a signing key meant restarting the services that used it',
    ],
    constraints: [
      'No big-bang cutover: every change shipped behind a flag or per-route config and went through QA and staging before production',
      'Existing logins and sessions had to keep working throughout',
      'All configuration lives in Git and is promoted between environments through GitOps',
    ],
    role: 'I wrote most of the authentication service changes during the migration, the matching gateway, Kubernetes and IAM configuration, the decision records, and the onboarding guide for product teams.',
    approach: [
      {
        phase: 'Phase 1',
        title: 'One issuer, one token shape',
        description:
          'Put a standard OAuth2 and OpenID Connect provider in front of the existing account store, with a consent step that issues one consistent set of claims, and services that register themselves as clients at startup.',
      },
      {
        phase: 'Phase 2',
        title: 'Checks at the gateway',
        description:
          'Replaced static per-consumer keys at the API gateway with a plugin chain that validates tokens against the provider’s published keys and passes verified identity to the service behind it. Wrote a decision record that every route enforces the audience a token was issued for.',
      },
      {
        phase: 'Phase 3',
        title: 'One service at a time',
        description:
          'Wrote a pattern for each team to own its gateway routes next to its application, and a guide for onboarding. Services moved over route by route with smoke tests, and a CI check confirms every route has the required auth plugins.',
      },
      {
        phase: 'Phase 4',
        title: 'Keys that rotate without restarts',
        description:
          'The signing key is mounted from a secret synced from the cloud secret store, and pods reload when it changes. A scheduled job rotates it, the previous key stays published so issued tokens remain valid, and alerts fire if rotation fails or stops running.',
      },
      {
        phase: 'Phase 5',
        title: 'Employee and older clients',
        description:
          'Added federation with the corporate identity provider, with account linking, for the employee app, and a bridge for older clients that still sign in with a password, protected by lockout after repeated failures and rate limits on the password endpoints.',
      },
    ],
    results: [
      'Services authenticate through one provider, with checks enforced at the gateway instead of reimplemented in each service',
      'Signing keys rotate on a schedule in every environment, without restarts, and the rotation job is monitored',
      'A new service joins by adding its gateway config, following the onboarding guide, with CI checking the auth wiring',
    ],
  },
  {
    id: 'consistent-permissions',
    navLabel: 'Consistent permissions',
    title: 'Making permission changes and their side effects survive failure',
    outcome:
      'Rebuilt how user changes reach the authorization service and other systems, so they follow the database commit through retried relays instead of network calls inside open transactions',
    context:
      'On the same platform, user and role data live in Postgres and access relationships in a separate authorization service. Changing a user also publishes events to other systems and ends that user’s sessions.',
    problem: [
      'Some user changes held a database transaction and lock open while calling the authorization service over the network',
      'A crash or an unreachable downstream system between the commit and a side effect could lose the event, leaving only a log line',
      'Business rules, SQL and cross-system calls were mixed in request handlers, and each flow handled post-commit failures differently',
      'Role and permission definitions shipped with service releases, with no separate way to verify them before production',
    ],
    constraints: [
      'Access checks had to stay correct while the authorization service caught up',
      'Every new path shipped behind a flag that defaults to off, so it could be turned back',
      'Several replicas run at once, so delivery must not double up or hold transactions open',
    ],
    role: 'I wrote the architecture review and refactor plan, the decision record for releasing permission definitions separately, and the implementation.',
    approach: [
      {
        phase: 'Phase 1',
        title: 'Write it down first',
        description:
          'Reviewed how the service was layered and where its transaction boundaries sat, and wrote an eight-phase refactor plan sized into tickets.',
      },
      {
        phase: 'Phase 2',
        title: 'One unit of work',
        description:
          'Moved every database change through a single unit of work and per-feature services, and made access checks follow committed database state, so updates to the authorization service could safely happen after the commit.',
      },
      {
        phase: 'Phase 3',
        title: 'A relay for permissions',
        description:
          'Each change records the affected user in a pending table inside its own transaction. A relay applies the change from committed state under a lock on a dedicated connection, so no transaction stays open during the network call, and it retries every few seconds until it succeeds.',
      },
      {
        phase: 'Phase 4',
        title: 'An outbox for events',
        description:
          'Events and session endings are written as outbox rows in the same transaction. Relays claim rows with FOR UPDATE SKIP LOCKED, delivery is at least once, and each event carries its outbox id so consumers can drop repeats.',
      },
      {
        phase: 'Phase 5',
        title: 'Permission definitions as their own release',
        description:
          'Compared four ways to apply role and permission definitions in a decision record, and chose to promote them as a separate release with a reconciler per environment. Changes are verified in QA and staging first, and customer role assignments are never touched.',
      },
    ],
    results: [
      'With the new path on, no user change calls the authorization service inside a database transaction; a failed sync no longer fails the request, and an integration test shows the relay catching up',
      'Events and session endings are retried until delivered instead of lost when a process dies after the commit',
      'Role and permission definitions are validated in CI and released separately from the service',
    ],
  },
  {
    id: 'payment-reconciliation',
    navLabel: 'Payment reconciliation',
    title: 'Rebuilding a Failing Payment Reconciliation System',
    outcome: 'Cut manual reconciliation work from 15 to 3 hours a week by rebuilding reconciliation on an event log',
    context:
      'Cross-border B2B payments fintech, $2M+ monthly in transactions. Reconciliation ran on cron jobs and spreadsheets and failed regularly. Finance spent 15+ hours a week on manual fixes, and engineering had no visibility into stuck transactions.',
    problem: [
      'No single source of truth for transaction state',
      'Race conditions between payment processor webhooks and internal state updates',
      'No observability: failures were discovered when customers complained',
      'No retry mechanism; failed reconciliations required manual database queries',
    ],
    constraints: [
      'Could not pause transaction processing during migration',
      'Existing data inconsistencies needed to be resolved without data loss',
      'Had to land ahead of audit season',
    ],
    role: 'Architect and primary implementer. Mentored engineers on event-driven patterns along the way.',
    approach: [
      {
        phase: 'Phase 1',
        title: 'Visibility First',
        description:
          'Before changing any processing logic, I instrumented the existing system: structured logging, a transaction state dashboard, and alerts for stuck transactions.',
      },
      {
        phase: 'Phase 2',
        title: 'Event-Sourced Transaction Log',
        description:
          'Introduced an append-only transaction event table as the source of truth. Every state change (initiated, confirmed, failed, reconciled) became an immutable event. Reconciliation became a projection over events rather than a brittle comparison of mutable states.',
      },
      {
        phase: 'Phase 3',
        title: 'Idempotent Webhook Handler',
        description:
          'Rebuilt the payment processor integration with idempotency keys and proper retry handling, so webhooks arriving out of order no longer corrupted state. Used the transactional outbox pattern to guarantee event publication.',
      },
      {
        phase: 'Phase 4',
        title: 'Automated Reconciliation Pipeline',
        description:
          'Replaced cron jobs with an event-driven pipeline: a dead-letter queue for failed reconciliations with automated retry and alerting, plus a finance dashboard for real-time reconciliation status.',
      },
    ],
    results: [
      'Manual intervention: 15 hours/week → 3 hours/week',
      'Reconciliation runs as a projection over an append-only event log instead of comparing mutable state',
      'Failed reconciliations are retried automatically and alerted on, instead of fixed by hand in the database',
    ],
    nextSteps:
      'Next: distributed tracing to correlate events across the payment processor, core banking, and notifications. Snapshot-based reconciliation for month-end to reduce event replay overhead.',
  },
  {
    id: 'jetstream-bridge',
    navLabel: 'jetstream_bridge',
    title: 'jetstream_bridge: reliable NATS messaging for Rails',
    outcome:
      'An open-source Ruby gem with a transactional outbox, idempotent inbox and dead-letter queue for NATS JetStream, with 22,000+ downloads and in production use',
    context:
      'Two Rails applications at work had to keep shared records in sync over NATS JetStream. A lost or duplicated message meant a wrong or missing record on the other side.',
    problem: [
      'Publishing after a database commit can lose the event if the process dies in between',
      'Redelivery can apply the same event twice',
      'Events that keep failing need somewhere to go other than endless retries or a silent drop',
      'Some deployments give applications NATS credentials without JetStream management permissions',
    ],
    constraints: [
      'Rails-native: generators, migrations, a health check, and safe eager loading',
      'Must run with least-privilege NATS users in production',
      'Testable without a running NATS server',
    ],
    role: 'Sole author and maintainer. I also integrated it into both applications at work.',
    approach: [
      {
        phase: 'Phase 1',
        title: 'Outbox and inbox',
        description:
          'Events are written to an outbox table in the same transaction as the change and published afterwards. Consumers record processed message ids in an inbox table, so redeliveries are skipped.',
      },
      {
        phase: 'Phase 2',
        title: 'Retries and a dead-letter queue',
        description:
          'Durable pull consumers by default, with backoff, and routing to a dead-letter subject after repeated failures.',
      },
      {
        phase: 'Phase 3',
        title: 'Safe topology',
        description:
          'Stream provisioning checks for overlapping subjects before creating anything, so a new stream can’t silently capture messages another stream already owns.',
      },
      {
        phase: 'Phase 4',
        title: 'Least privilege',
        description:
          'Later versions separate provisioning from runtime. With auto-provisioning off the application makes no JetStream management calls, provisioning runs as a separate task with admin credentials, and a push-consumer mode needs no JetStream API permissions at all.',
      },
    ],
    results: [
      '60 versions on RubyGems, from 1.4.0 (August 2025) to 7.1.4 (February 2026), and 22,000+ downloads',
      'About 96% test coverage at version 5.0, per the changelog',
      'In production between two Rails applications, where events that fail validation go to the dead-letter queue instead of being dropped',
      'A companion library, nats-pubsub, offers the same publish and subscribe model in Ruby and TypeScript',
    ],
  },
  {
    id: 'ditto',
    navLabel: 'ditto',
    title: 'ditto: a disposable database per test run',
    outcome:
      'An open-source Go CLI and shared host that restores isolated Postgres or MySQL copies from a scrubbed dump, across seven releases',
    context:
      'Database-backed tests and migrations fail in confusing ways when CI runs and developers share one mutable staging database, and copying production data to every laptop or runner isn’t acceptable either.',
    problem: [
      'One run changes rows another run expects to stay the same',
      'Local fixtures drift from the production schema and data shape',
      'Rolling back a transaction isn’t enough once background jobs or several connections are involved',
      'Real production data shouldn’t reach developer machines or CI logs',
    ],
    constraints: [
      'Must work with Postgres and MySQL, including managed databases with limited privileges',
      'CI runners shouldn’t need Docker access or credentials for the source database',
      'Docker socket access is effectively host-level privilege, so the shared host is the security boundary',
    ],
    role: 'Sole author: design, Go implementation, SDKs, documentation and release automation.',
    approach: [
      {
        phase: 'Phase 1',
        title: 'Dumps, not live clones',
        description:
          'One scheduled dump serves many restores, and the source database is touched only when the dump is refreshed. The trade-off is working from a recent snapshot instead of live state, and the architecture doc says so.',
      },
      {
        phase: 'Phase 2',
        title: 'Scrub once, before reuse',
        description:
          'Obfuscation rules run when the dump is refreshed, so every copy is restored from data that is already scrubbed instead of scrubbing on each restore.',
      },
      {
        phase: 'Phase 3',
        title: 'Local and shared-host modes',
        description:
          'A local mode for one machine, and a shared host with an authenticated API for CI, where callers see only their own copies and get credentials per copy. The host keeps the dump fresh, keeps warm copies ready and expires old ones.',
      },
      {
        phase: 'Phase 4',
        title: 'Ship it like a product',
        description:
          'GoReleaser builds, a Homebrew tap, Linux packages, Go, Python and TypeScript SDKs, GitHub Actions to create and delete copies, code scanning, and a changelog.',
      },
    ],
    results: [
      'Seven releases, from v0.1.0 (April 2026) to v0.4.0 (May 2026), with SDKs on PyPI and npm',
      'A path-traversal issue found by code scanning was fixed in v0.3.1',
      'v0.4.0 can leave chosen tables out of dumps, and avoids full-table buffering and privilege errors on managed MySQL',
    ],
  },
  {
    id: 'event-driven-migration',
    navLabel: 'Event-driven migration',
    title: 'Event-Driven Migration for a Monolithic API',
    outcome: 'Decomposed critical payment flows from a monolith into independently deployable, event-driven services',
    context:
      'Fintech running onboarding, KYC, wallets, and payments in one monolithic codebase. Deploys were slow, and any payment change risked breaking unrelated features.',
    problem: [
      'Single deployment artifact for unrelated business domains',
      'Database contention between KYC batch jobs and real-time payment queries',
      'No ability to scale payment processing independently',
      'Engineers afraid to touch payment code due to blast radius',
    ],
    constraints: [
      'Revenue-critical: the system could not go offline',
      'Small platform team',
      'Existing tests were integration-heavy and slow',
      'No existing message broker infrastructure',
    ],
    role: 'Technical lead. Owned architecture decisions, the RFC process, and rollout strategy. Coordinated feature-freeze windows with product and mentored the team on event-driven patterns.',
    approach: [
      {
        phase: 'Phase 1',
        title: 'Strangler Pattern Setup',
        description:
          'Introduced NATS JetStream as the event backbone and an adapter layer in the monolith to publish domain events without changing existing business logic. Payments began emitting events while still processing synchronously.',
      },
      {
        phase: 'Phase 2',
        title: 'Extract Payment Processing',
        description:
          'Built a new payment service that consumed events from the monolith and handled processor integrations, using feature flags to shift traffic gradually. The monolith became an event publisher; the new service became the processor.',
      },
      {
        phase: 'Phase 3',
        title: 'Implement Saga Coordination',
        description:
          'Multi-step payment flows (authorize → capture → notify) became explicit sagas with compensation handlers, so failed captures automatically triggered refund workflows. State lived in the event log, not scattered across service databases.',
      },
      {
        phase: 'Phase 4',
        title: 'Decommission Monolith Payment Code',
        description:
          'Once traffic was fully migrated and stable, removed payment processing from the monolith, reducing its deployment time and database load.',
      },
    ],
    results: [
      'Payment processing deploys and scales independently of the monolith',
      'Multi-step payment flows run as explicit sagas with automatic compensation',
      'Payment code removed from the monolith, taking its load off the shared database',
    ],
    nextSteps:
      'Next: extract KYC verification, which still causes database contention during batches, and add consumer-driven contract testing between the monolith and extracted services.',
  },
  {
    id: 'observability-from-zero',
    navLabel: 'Observability from zero',
    title: 'Building Observability from Zero',
    outcome:
      'Moved a team from finding incidents through customer complaints to dashboards, SLO-based alerts, and runbooks',
    context:
      'Early-stage startup with a growing application serving B2B logistics. No centralized logging, no metrics, no alerting. Incidents were discovered via customer complaints, and on-call was wearing the team down.',
    problem: [
      "No centralized logging; engineers SSH'd into production to tail logs",
      'No performance metrics; slow endpoints surfaced through customer complaints',
      'Alert fatigue from noisy, threshold-based alerts that cried wolf',
      'No runbooks; incident response was tribal knowledge',
    ],
    constraints: [
      'Tight budget: needed cost-effective tooling',
      'Small engineering team with no dedicated SRE',
      'Could not add significant latency to the request path',
      'Needed to show value quickly to justify continued investment',
    ],
    role: 'Sole owner: tooling selection, instrumentation, team training, and on-call process design. Reported to the CTO on progress and cost.',
    approach: [
      {
        phase: 'Phase 1',
        title: 'Centralized Logging',
        description:
          'Rolled out centralized logging with structured JSON logs across all services, plus saved searches for common failure patterns.',
      },
      {
        phase: 'Phase 2',
        title: 'Application Performance Monitoring',
        description:
          'Instrumented the application with key metrics: request latency by endpoint, error rates, database query time, and background job duration, with Grafana dashboards for real-time visibility.',
      },
      {
        phase: 'Phase 3',
        title: 'SLO-Based Alerting',
        description:
          'Replaced threshold alerts with SLO-based alerting. Defined error budgets for critical flows (order creation, payment processing) so alerts fired when the burn rate indicated a real problem, not transient noise.',
      },
      {
        phase: 'Phase 4',
        title: 'Runbooks and Incident Process',
        description:
          'Wrote runbooks for the most common incident types, established blameless postmortems, set up an incident channel with clear escalation paths, and trained the team on structured incident communication.',
      },
    ],
    results: [
      'Centralized, structured logs replaced tailing logs over SSH',
      'Dashboards and SLO-based alerts surface problems before customers report them',
      'Runbooks and blameless postmortems replaced tribal knowledge in incident response',
    ],
    nextSteps:
      'Next: distributed tracing across services, synthetic monitoring for critical journeys, and automated remediation for common failures.',
  },
]
