import { ButtonGroup, ButtonLink } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center px-6 sm:px-10 lg:px-20">
      <div>
        <p className="eyebrow mb-6">
          <span className="text-accent-text">404</span> · Not found
        </p>
        <h1 className="text-title font-semibold tracking-tight text-foreground">This page doesn&apos;t exist.</h1>
        <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <ButtonGroup>
          <ButtonLink href="/">Return home</ButtonLink>
          <ButtonLink href="/case-studies" variant="secondary">
            Case studies
          </ButtonLink>
        </ButtonGroup>
      </div>
    </main>
  )
}
