import { useEffect, useMemo, useRef, useState } from 'react'
import QuestionCard from '../components/QuestionCard'
import { useProgress } from '../hooks/useProgress'
import { allQuestions, shuffle } from '../lib/questionBank'

const LENGTH_OPTIONS = [
  { n: 10, minutes: 15 },
  { n: 22, minutes: 35 },
  { n: 44, minutes: 70 },
]

function formatTime(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000))
  const m = Math.floor(s / 60)
  const sec = s % 60
  return `${m}:${sec.toString().padStart(2, '0')}`
}

// Rough scaled-score model: maps accuracy to the 200-800 SAT Math scale using the
// difficulty of this pool (all "Hard" questions), so it trends higher than a
// full-difficulty-mix test would for the same accuracy.
function estimateScaledScore(correct: number, total: number) {
  if (total === 0) return 200
  const acc = correct / total
  return Math.round(400 + acc * 400)
}

type Phase = 'setup' | 'running' | 'results'

export default function MockTest() {
  const { recordAttempt, recordMock } = useProgress()
  const [phase, setPhase] = useState<Phase>('setup')
  const [lengthIdx, setLengthIdx] = useState(1)
  const [pool, setPool] = useState<ReturnType<typeof allQuestions>>([])
  const [i, setI] = useState(0)
  const [results, setResults] = useState<boolean[]>([])
  const resultsRef = useRef<boolean[]>([])
  const [questionStart, setQuestionStart] = useState(Date.now())
  const durationMsRef = useRef(0)
  const startedAtRef = useRef(0)
  const [remainingMs, setRemainingMs] = useState(0)

  const config = LENGTH_OPTIONS[lengthIdx]

  useEffect(() => {
    if (phase !== 'running') return
    const t = setInterval(() => {
      setRemainingMs((prev) => {
        const next = prev - 1000
        if (next <= 0) {
          clearInterval(t)
          finish()
          return 0
        }
        return next
      })
    }, 1000)
    return () => clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  function start() {
    const p = shuffle(allQuestions()).slice(0, config.n)
    setPool(p)
    setI(0)
    setResults([])
    resultsRef.current = []
    setQuestionStart(Date.now())
    startedAtRef.current = Date.now()
    setRemainingMs(config.minutes * 60 * 1000)
    setPhase('running')
  }

  function finish() {
    durationMsRef.current = Date.now() - startedAtRef.current
    const finalResults = resultsRef.current
    const correct = finalResults.filter(Boolean).length
    recordMock({
      id: crypto.randomUUID(),
      date: Date.now(),
      correct,
      total: finalResults.length || pool.length,
      scaledScore: estimateScaledScore(correct, finalResults.length || pool.length),
      durationMs: durationMsRef.current,
    })
    setResults(finalResults)
    setPhase('results')
  }

  const correctCount = useMemo(() => results.filter(Boolean).length, [results])

  if (phase === 'setup') {
    return (
      <div className="mx-auto max-w-xl animate-fade-in px-4 py-12">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>
          Mock Test
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
          A timed, no-feedback-until-you-submit test drawn from the full Hard-difficulty question pool. Explanations
          appear only after you finish.
        </p>

        <div className="mt-6 flex flex-col gap-2">
          {LENGTH_OPTIONS.map((opt, idx) => (
            <button
              key={opt.n}
              onClick={() => setLengthIdx(idx)}
              className="flex items-center justify-between rounded-lg border px-4 py-3 text-left text-sm"
              style={{
                borderColor: lengthIdx === idx ? 'var(--brand)' : 'var(--border)',
                background: lengthIdx === idx ? 'var(--brand-soft)' : 'var(--surface)',
                color: 'var(--text)',
              }}
            >
              <span className="font-medium">{opt.n} questions</span>
              <span style={{ color: 'var(--text-muted)' }}>{opt.minutes} minutes</span>
            </button>
          ))}
        </div>

        <button
          onClick={start}
          className="mt-6 w-full rounded-lg py-3 text-sm font-semibold text-white transition hover:opacity-90"
          style={{ background: 'var(--brand)' }}
        >
          Start timed test
        </button>
      </div>
    )
  }

  if (phase === 'results') {
    const pct = Math.round((correctCount / (results.length || 1)) * 100)
    return (
      <div className="mx-auto max-w-md animate-fade-in px-4 py-16 text-center">
        <div className="text-5xl">{pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '📚'}</div>
        <h1 className="mt-4 text-2xl font-bold" style={{ color: 'var(--text)' }}>
          Estimated score: {estimateScaledScore(correctCount, results.length)}
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
          {correctCount} / {results.length} correct ({pct}%) · {formatTime(durationMsRef.current)} elapsed
        </p>
        <p className="mx-auto mt-3 max-w-sm text-xs" style={{ color: 'var(--text-muted)' }}>
          This score estimate is a rough projection based on accuracy against Hard-difficulty questions only — not
          an official SAT scale.
        </p>
        <button
          onClick={() => setPhase('setup')}
          className="mt-6 rounded-lg px-4 py-2 text-sm font-semibold text-white"
          style={{ background: 'var(--brand)' }}
        >
          Take another
        </button>
      </div>
    )
  }

  const q = pool[i]
  if (!q) return null

  return (
    <div className="px-4 py-6">
      <div className="mx-auto mb-4 flex max-w-2xl items-center justify-between">
        <div className="h-1.5 w-full max-w-[70%] overflow-hidden rounded-full" style={{ background: 'var(--surface-2)' }}>
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${(i / pool.length) * 100}%`, background: 'var(--brand)' }}
          />
        </div>
        <span
          className="ml-3 rounded-md px-2 py-1 font-mono text-sm font-semibold"
          style={{
            color: remainingMs < 60000 ? 'var(--bad)' : 'var(--text)',
            background: 'var(--surface-2)',
          }}
        >
          ⏱ {formatTime(remainingMs)}
        </span>
      </div>
      <QuestionCard
        question={q}
        index={i}
        total={pool.length}
        hideImmediateFeedback
        onAnswered={(correct, response) => {
          resultsRef.current = [...resultsRef.current, correct]
          recordAttempt({
            questionId: q.id,
            topic: q.topic,
            correct,
            response,
            timeMs: Date.now() - questionStart,
            timestamp: Date.now(),
          })
        }}
        onNext={() => {
          if (i + 1 >= pool.length) {
            finish()
          } else {
            setI(i + 1)
            setQuestionStart(Date.now())
          }
        }}
      />
    </div>
  )
}
