import { useMemo } from 'react'
import { useProgress } from '../hooks/useProgress'
import { TOPIC_LABELS, TOPICS } from '../lib/questionBank'

export default function Stats() {
  const { progress, resetProgress } = useProgress()

  const topicStats = useMemo(() => {
    const acc: Record<string, { correct: number; total: number }> = {}
    for (const a of progress.attempts) {
      acc[a.topic] ??= { correct: 0, total: 0 }
      acc[a.topic].total++
      if (a.correct) acc[a.topic].correct++
    }
    return acc
  }, [progress.attempts])

  const totalCorrect = progress.attempts.filter((a) => a.correct).length
  const totalAttempts = progress.attempts.length
  const overallPct = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0

  return (
    <div className="mx-auto max-w-4xl animate-fade-in px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>
          Your Progress
        </h1>
        <button
          onClick={() => {
            if (confirm('Reset all progress? This cannot be undone.')) resetProgress()
          }}
          className="text-xs font-medium"
          style={{ color: 'var(--bad)' }}
        >
          Reset progress
        </button>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'XP', value: progress.xp },
          { label: 'Day streak', value: progress.streakDays },
          { label: 'Questions done', value: totalAttempts },
          { label: 'Accuracy', value: `${overallPct}%` },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border p-4 text-center" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
            <div className="text-2xl font-bold" style={{ color: 'var(--brand)' }}>
              {s.value}
            </div>
            <div className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
        Accuracy by domain
      </h2>
      <div className="mt-3 flex flex-col gap-3">
        {TOPICS.map((topic) => {
          const s = topicStats[topic]
          const pct = s && s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0
          return (
            <div key={topic}>
              <div className="mb-1 flex justify-between text-xs" style={{ color: 'var(--text)' }}>
                <span>{TOPIC_LABELS[topic]}</span>
                <span style={{ color: 'var(--text-muted)' }}>{s ? `${s.correct}/${s.total}` : 'Not started'}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full" style={{ background: 'var(--surface-2)' }}>
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${pct}%`, background: pct >= 70 ? 'var(--good)' : pct >= 40 ? 'var(--warn)' : 'var(--bad)' }}
                />
              </div>
            </div>
          )
        })}
      </div>

      <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
        Mock test history
      </h2>
      {progress.mockScores.length === 0 ? (
        <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
          No mock tests taken yet.
        </p>
      ) : (
        <div className="mt-3 overflow-hidden rounded-xl border" style={{ borderColor: 'var(--border)' }}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr style={{ background: 'var(--surface-2)', color: 'var(--text-muted)' }}>
                <th className="px-3 py-2 font-medium">Date</th>
                <th className="px-3 py-2 font-medium">Score</th>
                <th className="px-3 py-2 font-medium">Correct</th>
                <th className="px-3 py-2 font-medium">Duration</th>
              </tr>
            </thead>
            <tbody>
              {[...progress.mockScores].reverse().map((m) => (
                <tr key={m.id} className="border-t" style={{ borderColor: 'var(--border)', color: 'var(--text)' }}>
                  <td className="px-3 py-2">{new Date(m.date).toLocaleDateString()}</td>
                  <td className="px-3 py-2 font-semibold" style={{ color: 'var(--brand)' }}>
                    {m.scaledScore}
                  </td>
                  <td className="px-3 py-2">
                    {m.correct}/{m.total}
                  </td>
                  <td className="px-3 py-2">{Math.round(m.durationMs / 60000)} min</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
