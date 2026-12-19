import type { CaseStudy } from '@/types/content'

/*
 * Keep these factual. Figures must be backed by data/experience.ts, data/resume.ts, or a
 * public source (RubyGems, GitHub releases). Employer and client work is anonymous: no
 * company, product, internal system, team or person names, no vendor stack beyond what
 * the resume lists, no security weaknesses or unfinished fixes, and nothing claimed live
 * that shipped behind a flag. No figures or sector details that match an employer named on
 * Experience, and no details that tie two employer studies to the same company. No vanity
 * metrics (download, release or version counts). Say "we" only for documented team work;
 * "I" for what I owned. Results written "Label: before → after" render as a before/after
 * table.
 */

export const caseStudiesIntro = {
  headline: 'Case Studies',
  description: 'How each problem was understood, investigated, discussed and solved.',
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'central-sign-in',
    navLabel: 'Central sign-in',
    title: 'Every service checked tokens its own way',
    outcome:
      'Moving a platform’s services, route by route, onto one OAuth2 provider checked at the API gateway, with each product team migrating its own services using a shared pattern and guide.',
    context:
      'A platform runs its services on Kubernetes behind an API gateway, and product teams own their own services. Each service validated tokens in its own way, an older application still owned customer accounts, and an internal employee app needed sign-in through a corporate identity provider.',
    problem: [
      'Token checks were spread across services, with no single place to enforce issuer, audience and permission rules, so every service had to get them right on its own',
      'Old and new sessions had to work side by side while services moved over',
    ],
    constraints: [
      'No big-bang cutover: every change shipped behind a flag or per-route config and went through QA and staging before production',
      'Existing logins and sessions had to keep working throughout',
      'All configuration lives in Git and is promoted between environments through GitOps',
    ],
    approach: [
      {
        phase: 'Phase 1',
        title: 'One issuer, one token shape',
        description:
          'We started with one issuer. A standard OAuth2 and OpenID Connect provider went in front of the existing account store, so customer accounts stayed where they were while every service received the same claims through one consent step. Services registered themselves as clients at startup, so no client was set up by hand. I wrote most of the authentication service changes, and the gateway, Kubernetes and IAM configuration to match.',
      },
      {
        phase: 'Phase 2',
        title: 'Checks at the gateway',
        description:
          'A plugin chain at the API gateway replaced static per-consumer keys. It validates tokens against the provider’s published keys and passes verified identity to the service behind it, so a service can’t forget a check. The rule that every route enforces the audience a token was issued for was settled in a decision record, so a token issued for one service can’t be used against another.',
      },
      {
        phase: 'Phase 3',
        title: 'One service at a time',
        description:
          'Moving every service at once would have put all sign-ins at risk together. Instead, I wrote a shared pattern that let each team keep its gateway routes next to its application, and an onboarding guide that walked product teams through the move. Teams moved their services route by route with smoke tests, and a CI check fails the build if a route lacks the required auth plugins.',
      },
      {
        phase: 'Phase 4',
        title: 'Employee and older clients',
        description:
          'Federation with the corporate identity provider, with account linking, brought in the employee app. Older clients that still sign in with a password went through a bridge, protected by lockout after repeated failures and rate limits on the password endpoints.',
      },
    ],
    results: [
      'One place to enforce issuer, audience and permission rules, instead of one per service',
      'A new service joins by adding its gateway config, and CI catches missing auth wiring before it ships',
    ],
  },
  {
    id: 'consistent-permissions',
    navLabel: 'Consistent permissions',
    title: 'A crash could lose what a permission change set off',
    outcome:
      'Leading the rework of how user changes reach other systems, from architecture review to implementation, so they follow the database commit through retried relays instead of network calls inside open transactions. It shipped behind a flag.',
    context:
      'A platform keeps user and role data in Postgres and access relationships in a separate authorization service. Changing a user also publishes events to other systems and ends that user’s sessions, so a single change has to land in several places.',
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
    approach: [
      {
        phase: 'Phase 1',
        title: 'Write it down first',
        description:
          'I started with an investigation, not code: a review of how the service was layered and where its transaction boundaries sat. The findings became a phased refactor plan sized into tickets, so each change could be reviewed and turned back on its own instead of landing as one large rewrite.',
      },
      {
        phase: 'Phase 2',
        title: 'One unit of work',
        description:
          'Every database change was moved behind a single unit of work and per-feature services. Access checks were changed to follow committed database state, which is what made it safe to update the authorization service after the commit rather than inside it.',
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
          'Events and session endings are written as outbox rows in the same transaction as the change. Relays claim rows with FOR UPDATE SKIP LOCKED, so replicas never pick up the same row. Delivery is at least once rather than exactly once, and each event carries its outbox id so consumers can drop repeats.',
      },
      {
        phase: 'Phase 5',
        title: 'Permission definitions as their own release',
        description:
          'I weighed four ways to apply role and permission definitions in a decision record. The choice was to promote them as a separate release with a reconciler per environment, verified in QA and staging first, without ever touching customer role assignments.',
      },
    ],
    results: [
      'With the new path on, no user change calls the authorization service inside a database transaction; a failed sync no longer fails the request, and an integration test shows the relay catching up',
      'A crash after the commit no longer loses events or session endings',
      'Permission definitions can change without a service release',
    ],
  },
  {
    id: 'payment-reconciliation',
    navLabel: 'Payment reconciliation',
    title: 'Payment reconciliation kept failing',
    outcome:
      'Rebuilding reconciliation on an append-only event log, so failures are retried and alerted on instead of fixed by hand by the finance team.',
    context:
      'A payments business ran reconciliation on cron jobs and spreadsheets, and it failed regularly. The finance team spent hours every week fixing records by hand, and engineering had no visibility into stuck transactions.',
    problem: [
      'No single source of truth for transaction state',
      'Race conditions between payment processor webhooks and internal state updates',
      'No observability: failures were discovered when customers complained',
      'No retry mechanism; failed reconciliations required manual database queries',
    ],
    constraints: [
      'Transaction processing could not pause during the migration',
      'Existing data inconsistencies had to be resolved without data loss',
      'The work had to land ahead of audit season',
    ],
    approach: [
      {
        phase: 'Phase 1',
        title: 'Visibility first',
        description:
          'Before we changed any processing logic, the existing system got structured logging, a transaction state dashboard and alerts for stuck transactions. That gave the rebuild a baseline to be judged against.',
      },
      {
        phase: 'Phase 2',
        title: 'An event-sourced transaction log',
        description:
          'I designed an append-only transaction event table as the new source of truth, with every state change (initiated, confirmed, failed, reconciled) recorded as an immutable event. Reconciliation became a projection over those events, which gives the same answer on every replay, instead of a comparison of rows that kept changing underneath it. I mentored the other engineers on these event-driven patterns as we built it.',
      },
      {
        phase: 'Phase 3',
        title: 'Idempotent webhooks',
        description:
          'We rebuilt the payment processor integration with idempotency keys and proper retry handling, so webhooks arriving out of order no longer corrupted state. A transactional outbox guarantees that every state change is published.',
      },
      {
        phase: 'Phase 4',
        title: 'Automated retries',
        description:
          'An event-driven pipeline replaced the cron jobs. Failed reconciliations go to a dead-letter queue with automated retry and alerting, and the finance team got a dashboard of real-time reconciliation status instead of a spreadsheet.',
      },
    ],
    results: [
      'Manual reconciliation work dropped to a fraction of what it was',
      'Failures raise alerts instead of customer complaints',
    ],
    nextSteps:
      'Distributed tracing to follow a transaction across the payment processor, banking partners and notifications, and snapshot-based reconciliation at month-end to cut event replay time.',
  },
  {
    id: 'jetstream-bridge',
    navLabel: 'JetStream Bridge',
    title: 'Events between Rails apps were lost or applied twice',
    outcome:
      'Building and maintaining JetStream Bridge, an open-source gem that adds a transactional outbox, idempotent inbox and dead-letter queue to NATS JetStream, and putting it into production between two Rails applications.',
    context:
      'Two Rails applications had to keep shared records in sync over NATS JetStream. A lost or duplicated message meant a wrong or missing record on the other side.',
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
    approach: [
      {
        phase: 'Phase 1',
        title: 'Outbox and inbox',
        description:
          'Events are written to an outbox table in the same transaction as the change and published afterwards, so a crash can delay an event but not lose it. Consumers record processed message ids in an inbox table, so redeliveries are skipped.',
      },
      {
        phase: 'Phase 2',
        title: 'Retries and a dead-letter queue',
        description:
          'Durable pull consumers by default, with backoff, and routing to a dead-letter subject after repeated failures, so a bad event is set aside for inspection instead of blocking the queue or vanishing.',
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
      'In production between two Rails applications, where events that fail validation go to the dead-letter queue instead of being dropped',
      'A companion library, NatsPubsub, offers the same publish and subscribe model in Ruby and TypeScript',
    ],
  },
  {
    id: 'ditto',
    navLabel: 'Ditto',
    title: 'Tests broke each other on a shared staging database',
    outcome:
      'Building Ditto, an open-source Go tool that gives every test run its own database, restored from a dump that is already scrubbed of personal data.',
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
          'Obfuscation rules run when the dump is refreshed, so every copy is restored from data that is already scrubbed, and no restore can skip the step.',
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
          'GoReleaser builds, a Homebrew tap, Linux packages, Go, Python and TypeScript SDKs, GitHub Actions to create and delete copies, code scanning, and a changelog, so teams can adopt it without building it themselves.',
      },
    ],
    results: [
      'Each test run gets its own database, restored from data that is already scrubbed',
      'A path-traversal issue found by code scanning was fixed in v0.3.1',
      'v0.4.0 can leave chosen tables out of dumps, and avoids full-table buffering and privilege errors on managed MySQL',
    ],
  },
  {
    id: 'outbound-messaging',
    navLabel: 'Outbound messaging',
    title: 'Account emails could go missing without a trace',
    outcome:
      'Moving account emails onto one shared, observable path for email and SMS, and making provider failures visible and safe to retry, alongside teammates who hardened the message consumer.',
    context:
      'A platform sends email and SMS through several third-party providers. A shared Go service gives other services one way to send: they publish a versioned message to NATS JetStream, the service validates it against a stored schema, records the delivery and calls the right provider. Some older flows still went through a legacy queue chain that the platform team could not observe.',
    problem: [
      'On the legacy chain every hop logged success, so a lost email only surfaced when someone said it never arrived',
      'Non-production environments could send live email to real recipients',
      'One provider’s error responses surfaced as parse errors, hiding the status that would explain the failure, and an invalid message schema returned a server error that read like an outage',
      'A send that was rate limited, hit a temporary outage or never connected failed for good, and the email was lost',
    ],
    constraints: [
      'A retry must never deliver a message twice, and providers that send to each recipient separately cannot be retried safely',
      'Publishing must not slow down or fail the request that triggers it',
      'Each flow moved over only once its message schema and template were in place',
    ],
    approach: [
      {
        phase: 'Phase 1',
        title: 'One observable path',
        description:
          'I moved invitation and password-reset emails onto the shared service over NATS. Publishing is fire-and-forget: a failure is logged and counted, and the user’s request is never affected. Every reset email now carries its link, and its delivery is recorded in one place instead of across hosts nobody could see.',
      },
      {
        phase: 'Phase 2',
        title: 'Safe outside production',
        description:
          'Every environment now declares what it is, and startup fails on an unknown value. Outside production, email goes through the provider’s test mode, so it is logged but never delivered to a real person.',
      },
      {
        phase: 'Phase 3',
        title: 'Errors that say what happened',
        description:
          'A failed provider call now reports its HTTP status and the start of the response, instead of a parse error. A response that looked successful but carried no result is treated as a failure too. An invalid message schema now returns a client error, so a caller’s mistake no longer looks like an outage in logs and alerts.',
      },
      {
        phase: 'Phase 4',
        title: 'Retry only what is safe',
        description:
          'Email sends are retried, with backoff, only when the provider certainly did not accept them: rate limiting, a temporary outage, or a connection that never opened. Providers that send to each recipient separately are not retried, because a retry could repeat a send to people who already received it.',
      },
      {
        phase: 'Phase 5',
        title: 'A sturdier consumer, together',
        description:
          'While I consolidated the message processors and consumer setup into one table-driven path, teammates tuned the JetStream consumer: acknowledgement deadlines with a heartbeat for slow sends, bounded delivery attempts, a bounded worker pool for concurrency, reconnection handling and stream size limits. We reviewed each other’s changes as they landed.',
      },
    ],
    results: [
      'Invitation and password-reset emails go through one path where every delivery is recorded',
      'Test environments can no longer email real recipients by accident',
      'Provider failures report the real status, and caller mistakes no longer look like outages',
      'Temporary provider failures are retried instead of losing the email',
    ],
  },
  {
    id: 'key-rotation',
    navLabel: 'Key rotation',
    title: 'Rotating a signing key changed nothing until the service restarted',
    outcome:
      'Automating signing-key rotation from start to finish, so a new key reaches the running identity provider within minutes and tokens issued before the change keep working.',
    context:
      'A platform’s identity provider signed its access tokens with a private key that was replaced every week. Other services checked those tokens against a published set of public keys (JWKS). A weekly job already created each new key and stored it in the cloud secret store, but a fresh key only mattered once the identity provider started signing with it.',
    problem: [
      'The identity provider read its signing key once, at startup, and kept it in memory, so a rotated key sat unused until the next restart',
      'Rotation ran on a timer on a separate server, which had no way to restart the service running in Kubernetes',
      'The published key set had to carry both the new key and the one still in use, or tokens signed just before a rotation would be rejected',
      'A weekly job gives few chances to notice that something went wrong, and each finished run was cleaned up within an hour, leaving little to look at afterwards',
    ],
    constraints: [
      'Tokens issued before a rotation had to stay valid: no forced sign-outs',
      'Every change went through the test environments before production',
      'The rotation job got only the access it needed: one secret, one bucket for public keys, and a non-root container',
      'Deployments that didn’t use the new setup had to keep loading the key the old way',
    ],
    approach: [
      {
        phase: 'Phase 1',
        title: 'Finding where the change stopped',
        description:
          'I traced a rotated key from the cloud secret store to the running service and found that it stopped at startup: the service had no reason to read the key again. Instead of writing reload logic into the service, we used tooling the cluster already ran. The key is delivered as a mounted file synced from the cloud secret store, and a controller restarts the service whenever that secret changes.',
      },
      {
        phase: 'Phase 2',
        title: 'Making the service and the job safe to rotate',
        description:
          'The service now reads the mounted key first and refuses to start in production if the key ID is missing, so a broken setup fails loudly. The rotation job publishes each new public key next to the previous one, taking the previous key from the same mounted copy the running service signs with, so the published set always includes the key actually in use. A later change, reviewed by two teammates, made the job stop rather than publish a key set that leaves out the key in use, and the published file is served with no-cache headers so consumers see a rotation at once.',
      },
      {
        phase: 'Phase 3',
        title: 'Moving rotation into the cluster',
        description:
          'Rotation became a weekly scheduled job in each environment, running with a workload identity limited to the signing-key secret and the public-key bucket, in a non-root container. We went to the test environments first and checked two things: the service restarted on its own after a rotation, and tokens issued beforehand still worked. Production followed after review from platform and infrastructure colleagues.',
      },
      {
        phase: 'Phase 4',
        title: 'Making failures visible',
        description:
          'A weekly job needs its own safety net. Finished runs are now kept for up to three weeks instead of an hour, and two alerts cover the job: one for a failed run and one for no successful run within the weekly window plus some slack, each linked to a runbook. A reviewer spotted a tag mismatch in the first draft of the alert queries, which led the team to run the alerts in the test environments first and promote them to production only once they reported healthy.',
      },
    ],
    results: [
      'Signing keys rotate weekly in every environment, and the running service picks up each new key through an automatic rolling restart, with no manual step',
      'Tokens issued before a rotation stay valid, and a rotation that can’t include the key in use stops instead of publishing',
      'A failed or missed rotation raises an alert linked to a runbook, with up to three weeks of run history kept for diagnosis',
    ],
  },
]
