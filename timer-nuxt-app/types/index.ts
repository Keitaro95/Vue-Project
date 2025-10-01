// types/index.ts
export interface User {
  username: string
  token: string
}

export interface TimerState {
  seconds: number
  isRunning: boolean
  mode: 'up' | 'down'
}