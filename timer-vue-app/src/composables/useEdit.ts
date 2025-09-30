import { computed } from 'vue'
import { useEditStore } from '@/store/edit'
import { useTimerStore } from '@/store/timer'

export function useEdit() {
  const edit = useEditStore()
  const timer = useTimerStore()

  const parsed = computed(() => {
    const n = Number(edit.inputValue)
    return Number.isFinite(n) && n >= 0 ? Math.floor(n) : null
  })

  function apply() {
    const val = parsed.value
    if (val !== null) {
      timer.setSeconds(val)
    }
    edit.finishEdit()
  }

  return { edit, parsed, apply }
}
