import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

// Full-screen screenshot zoom shared by every guide.
export function ImageViewer({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const previous = document.activeElement as HTMLElement
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); if (e.key === 'Tab') { e.preventDefault(); closeRef.current?.focus() } }
    document.addEventListener('keydown', key)
    return () => { document.body.style.overflow = overflow; document.removeEventListener('keydown', key); previous?.focus() }
  }, [onClose])
  return <div className="modal-overlay image-viewer" role="dialog" aria-modal="true" aria-label={alt} onClick={onClose}><button className="viewer-close" ref={closeRef} onClick={onClose} aria-label="Close screenshot"><X size={24} /></button><img src={src} alt={alt} onClick={e => e.stopPropagation()} /><p>{alt}</p></div>
}
