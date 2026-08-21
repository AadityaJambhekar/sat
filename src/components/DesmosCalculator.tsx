import { useEffect, useRef, useState } from 'react'
import FloatingPanel from './FloatingPanel'
import { useTools } from '../hooks/useTools'
import { CalculatorIcon } from './Icons'

declare global {
  interface Window {
    Desmos?: {
      GraphingCalculator: (elt: HTMLElement, options?: Record<string, unknown>) => {
        destroy: () => void
      }
    }
  }
}

const DESMOS_SCRIPT_SRC = 'https://www.desmos.com/api/v1.9/calculator.js?apiKey=dcb31709b452b1cf9dc26972add0fda6'

let scriptPromise: Promise<void> | null = null
function loadDesmosScript(): Promise<void> {
  if (window.Desmos) return Promise.resolve()
  if (scriptPromise) return scriptPromise
  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = DESMOS_SCRIPT_SRC
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => {
      scriptPromise = null
      reject(new Error('Failed to load Desmos'))
    }
    document.head.appendChild(script)
  })
  return scriptPromise
}

function CalculatorBody() {
  const mountRef = useRef<HTMLDivElement | null>(null)
  const calcRef = useRef<{ destroy: () => void } | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    loadDesmosScript()
      .then(() => {
        if (cancelled || !mountRef.current || !window.Desmos) return
        calcRef.current = window.Desmos.GraphingCalculator(mountRef.current, {
          keypad: true,
          expressions: true,
          settingsMenu: true,
          zoomButtons: true,
          border: false,
          lockViewport: false,
        })
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
      calcRef.current?.destroy()
      calcRef.current = null
    }
  }, [])

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
        Couldn't load the calculator. Check your internet connection and reopen this panel.
      </div>
    )
  }

  return <div ref={mountRef} className="h-full w-full" />
}

export default function DesmosCalculator() {
  const { calcOpen, closeCalc } = useTools()
  if (!calcOpen) return null
  return (
    <FloatingPanel
      title="Graphing Calculator"
      icon={<CalculatorIcon width={16} height={16} />}
      onClose={closeCalc}
      width={420}
      height={520}
    >
      <CalculatorBody />
    </FloatingPanel>
  )
}
