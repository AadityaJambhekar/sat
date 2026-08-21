import { questions } from '../data/questions'
import type { MathTopic, Question } from '../types'

export const TOPIC_LABELS: Record<MathTopic, string> = {
  algebra: 'Algebra',
  'advanced-math': 'Advanced Math',
  'data-analysis': 'Problem-Solving & Data Analysis',
  'geometry-trig': 'Geometry & Trigonometry',
}

export const TOPICS = Object.keys(TOPIC_LABELS) as MathTopic[]

export function allQuestions(): Question[] {
  return questions
}

export function questionsByTopic(topic: MathTopic): Question[] {
  return questions.filter((q) => q.topic === topic)
}

export function questionById(id: string): Question | undefined {
  return questions.find((q) => q.id === id)
}

export function countByTopic(): Record<MathTopic, number> {
  const counts = { algebra: 0, 'advanced-math': 0, 'data-analysis': 0, 'geometry-trig': 0 } as Record<
    MathTopic,
    number
  >
  for (const q of questions) counts[q.topic]++
  return counts
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
