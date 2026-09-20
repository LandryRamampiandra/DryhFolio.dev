import { useEffect, type ReactNode } from 'react'
import { Icon } from './icons'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  icon?: string
  children: ReactNode
  size?: 'md' | 'lg'
}

export default function Modal({
  open,
  onClose,
  title,
  icon = 'admin_panel_settings',
  children,
  size = 'md',
}: ModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const width = size === 'lg' ? 'max-w-3xl' : 'max-w-md'

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className={`relative glass-panel rounded-2xl w-full ${width} max-h-[88vh] overflow-y-auto p-6 shadow-2xl shadow-black/60`}
      >
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/10">
          <h2 className="font-headline text-lg text-on-background flex items-center gap-2">
            <Icon name={icon} className="text-secondary" />
            {title}
          </h2>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="w-8 h-8 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors"
          >
            <Icon name="close" filled={false} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}