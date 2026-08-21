import { useState } from 'react'
import type { Question } from '../types'
import { useProgress } from '../hooks/useProgress'
import { TOPIC_LABELS } from '../lib/questionBank'

interface Props {
  question: Question
  index: number
  total: number
  onAnswered: (correct: boolean, response: string) => void
  onNext: () => void
  hideImmediateFeedback?: boolean
}

function normalizeNumeric(v: string): string {
  return v.trim().replace(/\s+/g, '')
}

function toNumber(v: string): number {
  const fracMatch = v.match(/^(-?\d+)\/(\d+)$/)
  if (fracMatch) return Number(fracMatch[1]) / Number(fracMatch[2])
  return Number(v)
}

function gridInMatches(input: string, correct: string): boolean {
  const a = normalizeNumeric(input)
  if (!a) return false
  const fa = toNumber(a)
  return correct.split(',').some((accepted) => {
    const b = normalizeNumeric(accepted)
    if (a === b) return true
    const fb = toNumber(b)
    if (!Number.isNaN(fa) && !Number.isNaN(fb)) return Math.abs(fa - fb) < 1e-6
    return false
  })
}

export default function QuestionCard({ question, index, total, onAnswered, onNext, hideImmediateFeedback }: Props) {
  const { progress, toggleBookmark } = useProgress()
  const [selected, setSelected] = useState<number | null>(null)
  const [gridValue, setGridValue] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [correct, setCorrect] = useState(false)
  const bookmarked = progress.bookmarked.includes(question.id)

  function submit() {
    if (submitted) return
    let isCorrect = false
    let response = ''
    if (question.type === 'mcq') {
      if (selected === null) return
      isCorrect = selected === question.answerIndex
      response = String(selected)
    } else {
      if (!gridValue.trim()) return
      isCorrect = gridInMatches(gridValue, question.correctAnswer)
      response = gridValue
    }
    setCorrect(isCorrect)
    setSubmitted(true)
    onAnswered(isCorrect, response)
  }

  function next() {
    setSelected(null)
    setGridValue('')
    setSubmitted(false)
    setCorrect(false)
    onNext()
  }

  const showFeedback = submitted && !hideImmediateFeedback

  return (
    <div className="mx-auto w-full max-w-2xl animate-fade-in">
      <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
        <span>
          Question {index + 1} of {total} · {TOPIC_LABELS[question.topic]}
        </span>
        <button onClick={() => toggleBookmark(question.id)} className="text-lg leading-none" aria-label="bookmark">
          {bookmarked ? '★' : '☆'}
        </button>
      </div>

      <div
        className="mt-3 rounded-xl border p-5"
        style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <pre
          className="whitespace-pre-wrap font-sans text-[15px] leading-relaxed"
          style={{ color: 'var(--text)', fontFamily: 'inherit' }}
        >
          {question.prompt}
        </pre>

        {question.type === 'mcq' ? (
          <div className="mt-4 flex flex-col gap-2">
            {question.choices.map((choice, i) => {
              const isSelected = selected === i
              const isCorrectChoice = i === question.answerIndex
              let style: React.CSSProperties = { borderColor: 'var(--border)', background: 'var(--surface-2)' }
              if (showFeedback) {
                if (isCorrectChoice) style = { borderColor: 'var(--good)', background: 'var(--good-soft)' }
                else if (isSelected && !isCorrectChoice) style = { borderColor: 'var(--bad)', background: 'var(--bad-soft)' }
              } else if (isSelected) {
                style = { borderColor: 'var(--brand)', background: 'var(--brand-soft)' }
              }
              return (
                <button
                  key={i}
                  disabled={submitted}
                  onClick={() => setSelected(i)}
                  className="flex items-start gap-3 rounded-lg border px-3 py-2.5 text-left text-sm transition disabled:cursor-default"
                  style={style}
                >
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold"
                    style={{ borderColor: 'currentColor' }}
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span style={{ color: 'var(--text)' }}>{choice}</span>
                </button>
              )
            })}
          </div>
        ) : (
          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              Enter your answer (student-produced response)
            </label>
            <input
              value={gridValue}
              disabled={submitted}
              onChange={(e) => setGridValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submit()}
              placeholder="e.g. 3/4 or -12"
              className="w-40 rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2"
              style={{
                background: submitted ? (correct ? 'var(--good-soft)' : 'var(--bad-soft)') : 'var(--surface-2)',
                borderColor: submitted ? (correct ? 'var(--good)' : 'var(--bad)') : 'var(--border)',
                color: 'var(--text)',
              }}
            />
            {submitted && !correct && (
              <span className="ml-3 text-sm" style={{ color: 'var(--good)' }}>
                Correct answer: {question.correctAnswer}
              </span>
            )}
          </div>
        )}

        {showFeedback && (
          <div
            className="mt-4 rounded-lg border p-3 text-sm animate-fade-in"
            style={{
              borderColor: correct ? 'var(--good)' : 'var(--bad)',
              background: correct ? 'var(--good-soft)' : 'var(--bad-soft)',
              color: 'var(--text)',
            }}
          >
            <div className="mb-1 font-semibold" style={{ color: correct ? 'var(--good)' : 'var(--bad)' }}>
              {correct ? '✓ Correct' : '✗ Not quite'}
            </div>
            <p className="whitespace-pre-wrap leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {question.rationale}
            </p>
          </div>
        )}

        <div className="mt-5 flex justify-end gap-2">
          {!submitted ? (
            <button
              onClick={submit}
              className="rounded-lg px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
              style={{ background: 'var(--brand)' }}
            >
              Submit
            </button>
          ) : (
            <button
              onClick={next}
              className="rounded-lg px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
              style={{ background: 'var(--brand)' }}
            >
              {index + 1 === total ? 'Finish' : 'Next question →'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
