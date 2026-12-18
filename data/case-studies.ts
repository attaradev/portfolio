import type { CaseStudy } from '@/types/content'

/*
 * Keep these factual. Figures must be backed by data/experience.ts or data/resume.ts
 * (e.g. $2M+ monthly volume, 15 → 3 hours/week); unverified metrics, team sizes and
 * timelines were removed on 2026-12-18. Results written "Label: before → after"
 * render as a before/after table.
 */

export const caseStudiesIntro = {
  headline: 'Case Studies',
  description:
    'Three problems in more depth: what was broken, what constrained the fix, and the decisions I made. Company details are left out; the work shipped to production.',
}

export const caseStudies: CaseStudy[] = [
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
