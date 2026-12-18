'use client'

import { useState, type BaseSyntheticEvent } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, CheckCircle, AlertCircle, ArrowLeft, Loader2 } from 'lucide-react'

import { buttonClasses } from '@/components/ui/primitives'
import { contactIntents, intentFields, consultingOptions, speakingFormats, type ContactIntent } from '@/data/contact'

const baseSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name is too long'),
  email: z.string().email('Please enter a valid email address'),
})

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

const fieldClass =
  'block w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-[0.9375rem] text-foreground placeholder:text-faint transition-[border-color,box-shadow] duration-150 hover:border-border-strong focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/20 disabled:opacity-60'
const labelClass = 'mb-1.5 block text-sm font-medium text-foreground'
const optionClass = 'flex cursor-pointer items-center gap-3 text-[0.9375rem] text-muted-foreground'
const legendClass = 'mb-2.5 text-sm font-medium text-foreground'

interface ContactFormProps {
  selectedIntent: ContactIntent | null
  onBack: () => void
}

export default function ContactForm({ selectedIntent, onBack }: ContactFormProps) {
  const [formStatus, setFormStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(baseSchema),
  })

  const fields = selectedIntent ? intentFields[selectedIntent] : []
  const intentLabel = contactIntents.find((i) => i.id === selectedIntent)?.label || ''

  const onSubmit = async (_: Record<string, string>, event?: BaseSyntheticEvent) => {
    setFormStatus('submitting')
    setErrorMessage('')

    // Collect all form data including dynamic fields
    const form = event?.target
    if (!(form instanceof HTMLFormElement)) return
    const formData = new FormData(form)
    const allData: Record<string, string> = {}
    formData.forEach((value, key) => {
      allData[key] = value.toString()
    })

    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

      if (accessKey) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: accessKey,
            ...allData,
            intent: intentLabel,
            from_name: 'Portfolio Contact Form',
            subject: `[${intentLabel}] New inquiry from ${allData.name}`,
            replyto: allData.email,
          }),
        })

        const result = await response.json()

        if (response.ok && result.success) {
          setFormStatus('success')
          reset()
          setTimeout(() => setFormStatus('idle'), 5000)
        } else {
          throw new Error(result.message || 'Form submission failed')
        }
      } else {
        // Fallback to mailto
        const subject = `[${intentLabel}] New inquiry`
        const body = Object.entries(allData)
          .map(([key, value]) => `${key}: ${value}`)
          .join('\n\n')
        const mailtoLink = `mailto:hello@attara.dev?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
        window.location.assign(mailtoLink)

        setTimeout(() => {
          setFormStatus('success')
          reset()
          setTimeout(() => setFormStatus('idle'), 5000)
        }, 500)
      }
    } catch (error) {
      setFormStatus('error')
      setErrorMessage('Something went wrong. Please try again or email me directly at hello@attara.dev')
      console.error('Form submission error:', error)
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Choose a different option
      </button>

      <div className="mb-6">
        <h2 className="text-xl font-semibold tracking-[-0.015em] text-foreground">{intentLabel}</h2>
        <p className="mt-1 text-[0.9375rem] text-muted-foreground">
          {contactIntents.find((i) => i.id === selectedIntent)?.description}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {/* Name Field */}
        <div>
          <label htmlFor="name" className={labelClass}>
            Your name{' '}
            <span className="text-accent-text" aria-hidden="true">
              *
            </span>
          </label>
          <input
            {...register('name')}
            type="text"
            id="name"
            name="name"
            placeholder="Jane Smith"
            autoComplete="name"
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={fieldClass}
            disabled={formStatus === 'submitting'}
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-sm text-destructive">
              {errors.name.message as string}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className={labelClass}>
            Your email{' '}
            <span className="text-accent-text" aria-hidden="true">
              *
            </span>
          </label>
          <input
            {...register('email')}
            type="email"
            id="email"
            name="email"
            placeholder="jane@company.com"
            autoComplete="email"
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={fieldClass}
            disabled={formStatus === 'submitting'}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-sm text-destructive">
              {errors.email.message as string}
            </p>
          )}
        </div>

        {/* Dynamic Fields based on Intent */}
        {fields.map((field, index) => (
          <div key={index}>
            <label htmlFor={`field-${index}`} className={labelClass}>
              {field.label}
            </label>
            {field.type === 'textarea' ? (
              <textarea
                id={`field-${index}`}
                name={field.label}
                placeholder={field.placeholder}
                rows={4}
                className={`${fieldClass} resize-y`}
                disabled={formStatus === 'submitting'}
              />
            ) : (
              <input
                type="text"
                id={`field-${index}`}
                name={field.label}
                placeholder={field.placeholder}
                className={fieldClass}
                disabled={formStatus === 'submitting'}
              />
            )}
          </div>
        ))}

        {/* Consulting-specific fields */}
        {selectedIntent === 'consulting' && (
          <>
            <fieldset>
              <legend className={legendClass}>Timeline</legend>
              <div className="space-y-2.5">
                {consultingOptions.timeline.map((option) => (
                  <label key={option.value} className={optionClass}>
                    <input
                      type="radio"
                      name="timeline"
                      value={option.value}
                      className="h-4 w-4 accent-[var(--accent)]"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className={legendClass}>Type of engagement</legend>
              <div className="space-y-2.5">
                {consultingOptions.engagement.map((option) => (
                  <label key={option.value} className={optionClass}>
                    <input
                      type="checkbox"
                      name="engagement"
                      value={option.value}
                      className="h-4 w-4 accent-[var(--accent)]"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        )}

        {/* Speaking-specific fields */}
        {selectedIntent === 'speaking' && (
          <fieldset>
            <legend className={legendClass}>Event Format</legend>
            <div className="grid grid-cols-2 gap-2">
              {speakingFormats.map((format) => (
                <label key={format.value} className={optionClass}>
                  <input type="radio" name="format" value={format.value} className="h-4 w-4 accent-[var(--accent)]" />
                  {format.label}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={formStatus === 'submitting' || formStatus === 'success'}
          className={buttonClasses('primary', 'h-11 w-full sm:w-auto sm:px-6')}
        >
          {formStatus === 'submitting' ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : formStatus === 'success' ? (
            <>
              <CheckCircle size={16} aria-hidden="true" />
              Message sent
            </>
          ) : (
            <>
              <Send size={16} aria-hidden="true" />
              Send message
            </>
          )}
        </button>

        {/* Success Message */}
        {formStatus === 'success' && (
          <div role="status" className="flex items-start gap-3 rounded-md border border-accent/40 bg-accent-subtle p-4">
            <CheckCircle size={18} className="mt-0.5 shrink-0 text-accent-text" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-foreground">Thank you for reaching out!</p>
              <p className="text-sm text-muted-foreground mt-1">
                I&apos;ll review your message and respond within 48 hours.
              </p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {formStatus === 'error' && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-md border border-destructive/40 bg-destructive/10 p-4"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0 text-destructive" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-destructive">Something went wrong</p>
              <p className="text-sm text-muted-foreground mt-1">{errorMessage}</p>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}
