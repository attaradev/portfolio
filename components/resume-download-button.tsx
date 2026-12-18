'use client'

import { useState, useCallback, type ReactNode } from 'react'
import { Download, Loader2 } from 'lucide-react'

import { buttonClasses } from '@/components/ui/primitives'

/** Builds the resume PDF in the browser on demand; the renderer loads only on first click. */
export function useResumeDownload() {
  const [isGenerating, setIsGenerating] = useState(false)

  const download = useCallback(async () => {
    setIsGenerating(true)
    try {
      const [{ pdf }, { default: ResumePDF }] = await Promise.all([
        import('@react-pdf/renderer'),
        import('./resume-pdf'),
      ])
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

interface ResumeDownloadButtonProps {
  children?: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
}

export default function ResumeDownloadButton({
  children = 'Download resume',
  variant = 'primary',
  className,
}: ResumeDownloadButtonProps) {
  const { download, isGenerating } = useResumeDownload()
  const Icon = isGenerating ? Loader2 : Download

  return (
    <button
      onClick={download}
      disabled={isGenerating}
      type="button"
      aria-busy={isGenerating}
      className={buttonClasses(variant, `disabled:cursor-wait ${className ?? ''}`)}
    >
      <Icon size={16} className={isGenerating ? 'animate-spin' : undefined} aria-hidden="true" />
      {isGenerating ? 'Generating…' : children}
    </button>
  )
}
