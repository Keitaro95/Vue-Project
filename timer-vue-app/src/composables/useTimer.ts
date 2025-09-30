import { onBeforeUnmount, ref } from 'vue'
import { useTimerStore } from '@/store/timer'

export function useTimer() {
  const store = useTimerStore()
  const intervalId = ref<number | null>(null)

  function startInterval() {
    if (intervalId.value !== null) return
    intervalId.value = window.setInterval(() => {
      store.tick()
      if (!store.isRunning) stopInterval()
    }, 1000)
  }

  function stopInterval() {
    if (intervalId.value !== null) {
      clearInterval(intervalId.value)
      intervalId.value = null
    }
  }

  function start() {
    store.start()
    startInterval()
  }

  function stop() {
    store.stop()
    stopInterval()
  }

  function toggle() {
    store.toggle()
    if (store.isRunning) startInterval()
    else stopInterval()
  }

  function reset(defaultSeconds = 1500) {
    store.reset(defaultSeconds)
    stopInterval()
  }

  onBeforeUnmount(() => stopInterval())

  return { start, stop, toggle, reset }
}
