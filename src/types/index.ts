export type MathTopic =
  | 'algebra'
  | 'advanced-math'
  | 'data-analysis'
  | 'geometry-trig'

export type Difficulty = 'easy' | 'medium' | 'hard'

interface QuestionBase {
  id: string
  topic: MathTopic
  difficulty: Difficulty
  prompt: string
  rationale: string
  standardIds?: string[]
}

export interface McqQuestion extends QuestionBase {
  type: 'mcq'
  choices: [string, string, string, string]
  answerIndex: 0 | 1 | 2 | 3
}

export interface GridInQuestion extends QuestionBase {
  type: 'gridin'
  correctAnswer: string
}

export type Question = McqQuestion | GridInQuestion

export interface AttemptRecord {
  questionId: string
  topic: MathTopic
  correct: boolean
  response: string
  timeMs: number
  timestamp: number
}

export interface ProgressState {
  attempts: AttemptRecord[]
  xp: number
  streakDays: number
  lastActiveDate: string | null
  mockScores: MockResult[]
  bookmarked: string[]
}

export interface MockResult {
  id: string
  date: number
  correct: number
  total: number
  scaledScore: number
  durationMs: number
}
