import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { AttemptRecord, MockResult, ProgressState } from '../types'
import { emptyProgress, loadProgress, saveProgress } from '../lib/storage'

interface ProgressApi {
  progress: ProgressState
  recordAttempt: (a: AttemptRecord) => void
  recordMock: (m: MockResult) => void
  toggleBookmark: (questionId: string) => void
  resetProgress: () => void
}

const Ctx = createContext<ProgressApi | null>(null)

function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress())

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  const api = useMemo<ProgressApi>(
    () => ({
      progress,
      recordAttempt: (a) =>
        setProgress((prev) => {
          const today = todayStr()
          let streakDays = prev.streakDays
          if (prev.lastActiveDate !== today) {
            const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
            streakDays = prev.lastActiveDate === yesterday ? prev.streakDays + 1 : 1
          }
          return {
            ...prev,
            attempts: [...prev.attempts, a],
            xp: prev.xp + (a.correct ? 10 : 2),
            streakDays,
            lastActiveDate: today,
          }
        }),
      recordMock: (m) =>
        setProgress((prev) => ({ ...prev, mockScores: [...prev.mockScores, m], xp: prev.xp + 50 })),
      toggleBookmark: (questionId) =>
        setProgress((prev) => ({
          ...prev,
          bookmarked: prev.bookmarked.includes(questionId)
            ? prev.bookmarked.filter((id) => id !== questionId)
            : [...prev.bookmarked, questionId],
        })),
      resetProgress: () => setProgress(emptyProgress()),
    }),
    [progress],
  )

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useProgress() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
