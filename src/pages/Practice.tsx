import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TOPIC_LABELS, TOPICS, countByTopic } from '../lib/questionBank'
import { questions } from '../data/questions'
import { useProgress } from '../hooks/useProgress'
import { ShuffleIcon, StarIcon } from '../components/Icons'
import type { MathTopic } from '../types'

type SessionLength = number | 'all'

export default function Practice() {
  const navigate = useNavigate()
  const { progress } = useProgress()
  const counts = useMemo(() => countByTopic(), [])
  const [numQuestions, setNumQuestions] = useState<SessionLength>('all')

  const topicAccuracy = useMemo(() => {
    const acc: Record<string, { correct: number; total: number }> = {}
    for (const a of progress.attempts) {
      acc[a.topic] ??= { correct: 0, total: 0 }
      acc[a.topic].total++
      if (a.correct) acc[a.topic].correct++
    }
    return acc
  }, [progress.attempts])

  function start(topic: MathTopic | 'all' | 'bookmarked') {
    navigate('/practice/session', { state: { topic, numQuestions } })
  }

  return (
    <div className="mx-auto max-w-5xl animate-fade-in px-4 py-8">
      <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>
        Practice
      </h1>
      <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
        {questions.length} official Hard-difficulty SAT Math questions, pulled straight from the College Board
        Question Bank. Pick a domain to drill, or work through everything in one sitting.
      </p>

      <div className="mt-5 flex items-center gap-3">
        <label className="text-sm font-medium" style={{ color: 'var(--text)' }}>
          Session length
        </label>
        <select
          value={numQuestions}
          onChange={(e) => setNumQuestions(e.target.value === 'all' ? 'all' : Number(e.target.value))}
          className="rounded-lg border px-3 py-1.5 text-sm outline-none"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}
        >
          <option value="all">All questions</option>
          {[5, 10, 15, 20].map((n) => (
            <option key={n} value={n}>
              {n} questions
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {TOPICS.map((topic) => {
          const stats = topicAccuracy[topic]
          const pct = stats && stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : null
          return (
            <button
              key={topic}
              onClick={() => start(topic)}
              className="flex flex-col items-start rounded-xl border p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className="font-semibold" style={{ color: 'var(--text)' }}>
                {TOPIC_LABELS[topic]}
              </div>
              <div className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                {counts[topic]} questions available
              </div>
              {pct !== null && (
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full" style={{ background: 'var(--surface-2)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, background: pct >= 70 ? 'var(--good)' : pct >= 40 ? 'var(--warn)' : 'var(--bad)' }}
                  />
                </div>
              )}
              {pct !== null && (
                <div className="mt-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {pct}% accuracy · {stats!.total} attempted
                </div>
              )}
            </button>
          )
        })}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          onClick={() => navigate('/practice/session', { state: { topic: 'all', numQuestions: 'all' } })}
          className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          style={{ background: 'var(--brand)' }}
        >
          <ShuffleIcon width={16} height={16} />
          Practice all {questions.length} questions
        </button>
        <button
          onClick={() => start('bookmarked')}
          disabled={progress.bookmarked.length === 0}
          className="flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition disabled:opacity-40"
          style={{ borderColor: 'var(--border)', color: 'var(--text)', background: 'var(--surface)' }}
        >
          <StarIcon width={16} height={16} />
          Review bookmarked ({progress.bookmarked.length})
        </button>
      </div>
    </div>
  )
}
