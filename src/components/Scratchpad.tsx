import { useEffect, useRef, useState } from 'react'
import FloatingPanel from './FloatingPanel'
import { useTools } from '../hooks/useTools'
import { PencilIcon } from './Icons'

const COLORS = ['#17172b', '#dc2626', '#2563eb', '#16a34a', '#d97706']

type Tool = 'pen' | 'highlighter' | 'eraser'

function ScratchpadBody() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null)
  const drawing = useRef(false)
  const history = useRef<ImageData[]>([])
  const [tool, setTool] = useState<Tool>('pen')
  const [color, setColor] = useState(COLORS[0])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const parent = canvas.parentElement!
    const dpr = window.devicePixelRatio || 1
    const resize = () => {
      const { width, height } = parent.getBoundingClientRect()
      const prevImg = canvas.width > 0 ? canvas.toDataURL() : null
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      const ctx = canvas.getContext('2d')!
      ctx.scale(dpr, dpr)
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctxRef.current = ctx
      if (prevImg) {
        const img = new Image()
        img.onload = () => ctx.drawImage(img, 0, 0, width, height)
        img.src = prevImg
      }
    }
    resize()
    const obs = new ResizeObserver(resize)
    obs.observe(parent)
    return () => obs.disconnect()
  }, [])

  function pushHistory() {
    const canvas = canvasRef.current
    const ctx = ctxRef.current
    if (!canvas || !ctx) return
    history.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height))
    if (history.current.length > 30) history.current.shift()
  }

  function getPos(e: React.PointerEvent) {
    const rect = canvasRef.current!.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  function onDown(e: React.PointerEvent) {
    const ctx = ctxRef.current
    if (!ctx) return
    pushHistory()
    drawing.current = true
    const { x, y } = getPos(e)
    ctx.beginPath()
    ctx.moveTo(x, y)
    ;(e.target as Element).setPointerCapture(e.pointerId)
  }

  function onMove(e: React.PointerEvent) {
    if (!drawing.current) return
    const ctx = ctxRef.current
    if (!ctx) return
    const { x, y } = getPos(e)
    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.lineWidth = 24
      ctx.strokeStyle = 'rgba(0,0,0,1)'
    } else {
      ctx.globalCompositeOperation = 'source-over'
      ctx.strokeStyle = color
      ctx.globalAlpha = tool === 'highlighter' ? 0.35 : 1
      ctx.lineWidth = tool === 'highlighter' ? 16 : 3
    }
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  function onUp() {
    drawing.current = false
    ctxRef.current?.beginPath()
    if (ctxRef.current) ctxRef.current.globalAlpha = 1
  }

  function undo() {
    const ctx = ctxRef.current
    const canvas = canvasRef.current
    if (!ctx || !canvas) return
    const prev = history.current.pop()
    if (prev) ctx.putImageData(prev, 0, 0)
    else ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  function clear() {
    const ctx = ctxRef.current
    const canvas = canvasRef.current
    if (!ctx || !canvas) return
    pushHistory()
    ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  return (
    <div className="flex h-full w-full flex-col">
      <div
        className="flex flex-wrap items-center gap-1.5 border-b px-2 py-1.5"
        style={{ borderColor: 'var(--border)' }}
      >
        {(['pen', 'highlighter', 'eraser'] as Tool[]).map((t) => (
          <button
            key={t}
            onClick={() => setTool(t)}
            className="rounded-md px-2 py-1 text-xs font-medium capitalize"
            style={{
              background: tool === t ? 'var(--brand)' : 'var(--surface-2)',
              color: tool === t ? 'white' : 'var(--text)',
            }}
          >
            {t === 'pen' ? 'Pen' : t === 'highlighter' ? 'Highlight' : 'Erase'}
          </button>
        ))}
        <div className="mx-1 h-5 w-px" style={{ background: 'var(--border)' }} />
        {COLORS.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            className="h-5 w-5 rounded-full ring-offset-1"
            style={{ background: c, outline: color === c ? `2px solid ${c}` : 'none', outlineOffset: 2 }}
            aria-label={`color ${c}`}
          />
        ))}
        <div className="ml-auto flex gap-1">
          <button onClick={undo} className="rounded-md px-2 py-1 text-xs" style={{ background: 'var(--surface-2)', color: 'var(--text)' }}>
            Undo
          </button>
          <button onClick={clear} className="rounded-md px-2 py-1 text-xs" style={{ background: 'var(--bad-soft)', color: 'var(--bad)' }}>
            Clear
          </button>
        </div>
      </div>
      <div className="min-h-0 flex-1" style={{ background: '#fffef7' }}>
        <canvas
          ref={canvasRef}
          className="h-full w-full touch-none"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
        />
      </div>
    </div>
  )
}

export default function Scratchpad() {
  const { scratchpadOpen, closeScratchpad } = useTools()
  if (!scratchpadOpen) return null
  return (
    <FloatingPanel
      title="Scratchpad"
      icon={<PencilIcon width={16} height={16} />}
      onClose={closeScratchpad}
      width={440}
      height={480}
      initial={{ x: 20, y: 90 }}
    >
      <ScratchpadBody />
    </FloatingPanel>
  )
}
