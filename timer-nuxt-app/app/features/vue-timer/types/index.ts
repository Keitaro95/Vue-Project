// Timer Feature Types
export interface TimerState {
  seconds: number
  isRunning: boolean
  mode: 'up' | 'down'
  _intervalId: number | null
}

export type TimerMode = 'up' | 'down'

export interface TimerActions {
  setCountup(): void
  setCountDown(sec: number): void
  start(): void
  stop(): void
  reset(): void
  tick(): void
}