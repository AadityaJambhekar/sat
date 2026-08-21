import { useRef, useState, type ReactNode } from 'react'
import { CloseIcon } from './Icons'

interface Props {
  title: string
  icon: ReactNode
  onClose: () => void
  children: ReactNode
  initial?: { x: number; y: number }
  width?: number
  height?: number
}

export default function FloatingPanel({ title, icon, onClose, children, initial, width = 380, height = 480 }: Props) {
  const [pos, setPos] = useState(
    initial ?? { x: Math.max(20, window.innerWidth - width - 40), y: 90 },
  )
  const dragRef = useRef<{ dx: number; dy: number } | null>(null)

  function onPointerDown(e: React.PointerEvent) {
    dragRef.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y }
    ;(e.target as Element).setPointerCapture(e.pointerId)
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!dragRef.current) return
    const x = Math.min(Math.max(0, e.clientX - dragRef.current.dx), window.innerWidth - 60)
    const y = Math.min(Math.max(0, e.clientY - dragRef.current.dy), window.innerHeight - 40)
    setPos({ x, y })
  }
  function onPointerUp() {
    dragRef.current = null
  }

  return (
    <div
      className="fixed z-50 flex flex-col rounded-xl border shadow-2xl animate-pop overflow-hidden"
      style={{
        left: pos.x,
        top: pos.y,
        width,
        height,
        background: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div
        className="flex cursor-move items-center justify-between gap-2 border-b px-3 py-2 select-none"
        style={{ borderColor: 'var(--border)', background: 'var(--surface-2)', touchAction: 'none' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--text)' }}>
          {icon}
          {title}
        </div>
        <button
          onClick={onClose}
          className="rounded-md p-1 text-xs hover:bg-black/10 dark:hover:bg-white/10"
          style={{ color: 'var(--text-muted)' }}
          aria-label={`Close ${title}`}
        >
          <CloseIcon />
        </button>
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  )
}
