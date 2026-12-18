'use client'

import { useState, useCallback } from 'react'
import { Download, Loader2 } from 'lucide-react'

import { buttonClasses } from '@/components/ui/primitives'

interface ResumeDownloadButtonProps {
  label: string
}

export default function ResumeDownloadButton({ label }: ResumeDownloadButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false)

  const handleDownload = useCallback(async () => {
    setIsGenerating(true)
    try {
      // Dynamic imports to avoid SSR issues
      const { pdf } = await import('@react-pdf/renderer')
      const { default: ResumePDF } = await import('./resume-pdf')

      const blob = await pdf(<ResumePDF />).toBlob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'Mike_Attara_Resume.pdf'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error generating PDF:', error)
    } finally {
      setIsGenerating(false)
    }
  }, [])

  return (
    <button
      onClick={handleDownload}
      disabled={isGenerating}
      type="button"
      aria-busy={isGenerating}
      className={buttonClasses('primary', 'disabled:cursor-wait')}
    >
      {isGenerating ? (
        <Loader2 size={16} className="animate-spin" aria-hidden="true" />
      ) : (
        <Download size={16} aria-hidden="true" />
      )}
      {isGenerating ? 'Generating…' : label}
    </button>
  )
}
