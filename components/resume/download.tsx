'use client'

import { useState, useCallback, type ComponentProps, type ReactNode } from 'react'
import { Download, Loader2 } from 'lucide-react'

import { buttonClasses, type ButtonVariant } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/** Builds the resume PDF in the browser on demand; the renderer loads only on first click. */
function useResumeDownload() {
  const [isGenerating, setIsGenerating] = useState(false)

  const download = useCallback(async () => {
    setIsGenerating(true)
    try {
      const [{ pdf }, { default: ResumePDF }] = await Promise.all([import('@react-pdf/renderer'), import('./pdf')])
      const blob = await pdf(<ResumePDF />).toBlob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'Mike_Attara_Resume.pdf'
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error generating PDF:', error)
    } finally {
      setIsGenerating(false)
    }
  }, [])

  return { download, isGenerating }
}

type RenderContent = (state: { isGenerating: boolean }) => ReactNode

interface ResumeDownloadButtonProps extends Omit<ComponentProps<'button'>, 'children' | 'onClick'> {
  /** Label next to the default icon, or a function that renders the whole content from state. */
  children?: ReactNode | RenderContent
  /** A button variant, or 'unstyled' to style it entirely through className. */
  variant?: ButtonVariant | 'unstyled'
}

/** Downloads the resume PDF. Exposes data-state="idle|generating" for styling and tests. */
export default function ResumeDownloadButton({
  children = 'Download resume',
  variant = 'primary',
  className,
  ...props
}: ResumeDownloadButtonProps) {
  const { download, isGenerating } = useResumeDownload()
  const Icon = isGenerating ? Loader2 : Download
  const classes = cn('disabled:cursor-wait', className)

  return (
    <button
      type="button"
      data-slot="resume-download"
      data-state={isGenerating ? 'generating' : 'idle'}
      onClick={download}
      disabled={isGenerating}
      aria-busy={isGenerating}
      className={variant === 'unstyled' ? classes : buttonClasses(variant, classes)}
      {...props}
    >
      {typeof children === 'function' ? (
        children({ isGenerating })
      ) : (
        <>
          <Icon size={16} className={isGenerating ? 'animate-spin' : undefined} aria-hidden="true" />
          {isGenerating ? 'Generating…' : children}
        </>
      )}
    </button>
  )
}
