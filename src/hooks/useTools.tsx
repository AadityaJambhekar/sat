import { createContext, useContext, useState, type ReactNode } from 'react'

interface ToolsApi {
  calcOpen: boolean
  scratchpadOpen: boolean
  toggleCalc: () => void
  toggleScratchpad: () => void
  closeCalc: () => void
  closeScratchpad: () => void
}

const Ctx = createContext<ToolsApi | null>(null)

export function ToolsProvider({ children }: { children: ReactNode }) {
  const [calcOpen, setCalcOpen] = useState(false)
  const [scratchpadOpen, setScratchpadOpen] = useState(false)

  return (
    <Ctx.Provider
      value={{
        calcOpen,
        scratchpadOpen,
        toggleCalc: () => setCalcOpen((v) => !v),
        toggleScratchpad: () => setScratchpadOpen((v) => !v),
        closeCalc: () => setCalcOpen(false),
        closeScratchpad: () => setScratchpadOpen(false),
      }}
    >
      {children}
    </Ctx.Provider>
  )
}

export function useTools() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useTools must be used within ToolsProvider')
  return ctx
}
