// Timer Composables
import { useTimerStore } from '../stores/timer'
import { computed } from 'vue'
import type { TimerMode } from '../types'

export const useTimer = () => {
  const timer = useTimerStore()
  
  const isRunning = computed(() => timer.isRunning)
  const seconds = computed(() => timer.seconds)
  const mode = computed(() => timer.mode)
  
  const setMode = (newMode: TimerMode, initialSeconds = 0) => {
    if (newMode === 'up') {
      timer.setCountup()
    } else {
      timer.setCountDown(initialSeconds)
    }
  }
  
  const toggleTimer = () => {
    if (timer.isRunning) {
      timer.stop()
    } else {
      timer.start()
    }
  }
  
  return {
    // State
    isRunning,
    seconds,
    mode,
    
    // Actions
    start: timer.start,
    stop: timer.stop,
    reset: timer.reset,
    setMode,
    toggleTimer,
    setCountup: timer.setCountup,
    setCountDown: timer.setCountDown
  }
}