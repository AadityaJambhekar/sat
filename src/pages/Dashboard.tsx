import { Link } from 'react-router-dom'
import { useProgress } from '../hooks/useProgress'
import { TOPIC_LABELS, TOPICS, countByTopic } from '../lib/questionBank'
import { questions } from '../data/questions'

export default function Dashboard() {
  const { progress } = useProgress()
  const counts = countByTopic()
  const totalAttempts = progress.attempts.length
  const totalCorrect = progress.attempts.filter((a) => a.correct).length
  const pct = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0

  return (
    <div className="mx-auto max-w-5xl animate-fade-in px-4 py-8">
      <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>
        Welcome back 👋
      </h1>
      <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
        {questions.length} official Hard-difficulty SAT Math questions loaded from the College Board Question Bank.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'XP', value: progress.xp, icon: '⚡' },
          { label: 'Day streak', value: progress.streakDays, icon: '🔥' },
          { label: 'Accuracy', value: `${pct}%`, icon: '🎯' },
          { label: 'Bookmarked', value: progress.bookmarked.length, icon: '★' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border p-4" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
            <div className="text-xl">{s.icon}</div>
            <div className="mt-1 text-xl font-bold" style={{ color: 'var(--text)' }}>
              {s.value}
            </div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Link
          to="/practice"
          className="rounded-xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md"
          style={{ background: 'var(--brand-soft)', borderColor: 'var(--brand)' }}
        >
          <div className="text-2xl">🎯</div>
          <div className="mt-2 font-semibold" style={{ color: 'var(--text)' }}>
            Start Practicing
          </div>
          <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
            Drill by domain with instant feedback and full explanations.
          </p>
        </Link>
        <Link
          to="/mock"
          className="rounded-xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="text-2xl">⏱️</div>
          <div className="mt-2 font-semibold" style={{ color: 'var(--text)' }}>
            Take a Mock Test
          </div>
          <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
            Timed, exam-like conditions with a scaled score estimate.
          </p>
        </Link>
        <Link
          to="/formulas"
          className="rounded-xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="text-2xl">📐</div>
          <div className="mt-2 font-semibold" style={{ color: 'var(--text)' }}>
            Formula Sheet
          </div>
          <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
            Every geometry, algebra, and stats formula you need.
          </p>
        </Link>
      </div>

      <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
        Question bank by domain
      </h2>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {TOPICS.map((t) => (
          <Link
            key={t}
            to="/practice"
            className="rounded-lg border p-3 text-center transition hover:-translate-y-0.5"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="text-lg font-bold" style={{ color: 'var(--brand)' }}>
              {counts[t]}
            </div>
            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {TOPIC_LABELS[t]}
            </div>
          </Link>
        ))}
      </div>

      <div
        className="mt-8 flex flex-wrap items-center gap-3 rounded-xl border p-4 text-sm"
        style={{ background: 'var(--surface-2)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
      >
        <span>💡 Tip: the graphing calculator and scratchpad are available from the sidebar on every page.</span>
      </div>
    </div>
  )
}
