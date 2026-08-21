import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import QuestionCard from '../components/QuestionCard'
import { useProgress } from '../hooks/useProgress'
import { allQuestions, questionsByTopic, shuffle } from '../lib/questionBank'
import type { MathTopic } from '../types'

interface SessionState {
  topic: MathTopic | 'all' | 'bookmarked'
  numQuestions: number
}

export default function PracticeSession() {
  const location = useLocation()
  const navigate = useNavigate()
  const { recordAttempt, progress } = useProgress()
  const state = location.state as SessionState | null

  const pool = useMemo(() => {
    if (!state) return []
    let base = state.topic === 'all' ? allQuestions() : state.topic === 'bookmarked'
      ? allQuestions().filter((q) => progress.bookmarked.includes(q.id))
      : questionsByTopic(state.topic)
    base = shuffle(base)
    return state.topic === 'bookmarked' ? base : base.slice(0, state.numQuestions)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [i, setI] = useState(0)
  const [results, setResults] = useState<boolean[]>([])
  const [startTime] = useState(Date.now())
  const [questionStart, setQuestionStart] = useState(Date.now())
  const [done, setDone] = useState(false)

  if (!state || pool.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <p style={{ color: 'var(--text-muted)' }}>No questions to practice yet.</p>
        <button
          onClick={() => navigate('/practice')}
          className="mt-4 rounded-lg px-4 py-2 text-sm font-semibold text-white"
          style={{ background: 'var(--brand)' }}
        >
          Back to Practice
        </button>
      </div>
    )
  }

  if (done) {
    const correct = results.filter(Boolean).length
    const pct = Math.round((correct / results.length) * 100)
    return (
      <div className="mx-auto max-w-md animate-fade-in px-4 py-16 text-center">
        <div className="text-5xl">{pct >= 80 ? '🎉' : pct >= 50 ? '👍' : '💪'}</div>
        <h1 className="mt-4 text-2xl font-bold" style={{ color: 'var(--text)' }}>
          {correct} / {results.length} correct
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
          {pct}% accuracy · {Math.round((Date.now() - startTime) / 1000)}s
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={() => navigate('/practice')}
            className="rounded-lg border px-4 py-2 text-sm font-semibold"
            style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
          >
            Back to Practice
          </button>
          <button
            onClick={() => navigate('/practice/session', { state, replace: true })}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-white"
            style={{ background: 'var(--brand)' }}
          >
            Practice again
          </button>
        </div>
      </div>
    )
  }

  const q = pool[i]

  return (
    <div className="px-4 py-8">
      <div className="mx-auto mb-4 max-w-2xl">
        <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ background: 'var(--surface-2)' }}>
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${(i / pool.length) * 100}%`, background: 'var(--brand)' }}
          />
        </div>
      </div>
      <QuestionCard
        question={q}
        index={i}
        total={pool.length}
        onAnswered={(correct, response) => {
          recordAttempt({
            questionId: q.id,
            topic: q.topic,
            correct,
            response,
            timeMs: Date.now() - questionStart,
            timestamp: Date.now(),
          })
          setResults((r) => [...r, correct])
        }}
        onNext={() => {
          if (i + 1 >= pool.length) {
            setDone(true)
          } else {
            setI(i + 1)
            setQuestionStart(Date.now())
          }
        }}
      />
    </div>
  )
}
