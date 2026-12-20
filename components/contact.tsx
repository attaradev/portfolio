'use client'

import { useState } from 'react'

import ContactForm from '@/components/contact/form'
import { contactIntro, contactIntents, contactExpectations, socialLinks, type ContactIntent } from '@/data/contact'
import { ArrowNudge } from '@/components/ui/button'
import { frame, PageHeader } from '@/components/ui/layout'
import { Eyebrow } from '@/components/ui/typography'

export default function Contact() {
  const [selectedIntent, setSelectedIntent] = useState<ContactIntent | null>(null)

  return (
    <div className={`${frame} pt-10`}>
      <PageHeader index="06" label="Contact" title={contactIntro.headline} lead={contactIntro.description}>
        <a href="mailto:mike@attara.dev" className="link font-mono text-[0.9375rem]">
          mike@attara.dev
        </a>
      </PageHeader>

      <div className="grid items-start gap-14 pb-20 *:min-w-0 lg:grid-cols-[1.5fr_1fr]">
        <div>
          {!selectedIntent ? (
            <div role="group" aria-labelledby="intent-heading">
              <h2 id="intent-heading" className="eyebrow mb-4">
                What brings you here?
              </h2>
              <ul className="border-t border-border">
                {contactIntents.map((intent, i) => {
                  const Icon = intent.icon
                  return (
                    <li key={intent.id} className="border-b border-border">
                      <button
                        type="button"
                        onClick={() => setSelectedIntent(intent.id)}
                        className="group grid w-full grid-cols-[1.75rem_1fr_auto] items-start gap-x-4 py-5 text-left"
                      >
                        <span className="font-mono text-[0.6875rem] text-faint tabular pt-1">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>
                          <span className="flex items-center gap-2.5 font-medium text-foreground transition-colors group-hover:text-accent-text">
                            <Icon size={16} strokeWidth={1.75} aria-hidden="true" className="text-muted-foreground" />
                            {intent.label}
                          </span>
                          <span className="mt-1 block text-[0.9375rem] leading-relaxed text-muted-foreground">
                            {intent.description}
                          </span>
                        </span>
                        <ArrowNudge className="mt-1 text-faint group-hover:text-foreground" />
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : (
            <div className="page-enter">
              <ContactForm selectedIntent={selectedIntent} onBack={() => setSelectedIntent(null)} />
            </div>
          )}
        </div>

        <aside className="space-y-10 lg:border-l lg:border-border lg:pl-10">
          <div>
            <Eyebrow className="mb-4">What to expect</Eyebrow>
            <dl className="space-y-5">
              {contactExpectations.map((item) => (
                <div key={item.title}>
                  <dt className="text-sm font-medium text-foreground">{item.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <Eyebrow className="mb-3">Find me online</Eyebrow>
            <ul className="border-t border-border">
              {socialLinks.map((link) => {
                const Icon = link.icon
                return (
                  <li key={link.label} className="border-b border-border">
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 py-3 text-sm"
                    >
                      <Icon size={16} strokeWidth={1.75} aria-hidden="true" className="text-muted-foreground" />
                      <span className="font-medium text-foreground group-hover:text-accent-text">{link.label}</span>
                      <span className="truncate text-muted-foreground">{link.helper}</span>
                      <ArrowNudge className="ml-auto text-faint group-hover:text-foreground" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
