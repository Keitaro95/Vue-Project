import { defineStore } from 'pinia'

export const useEditStore = defineStore('edit', {
  state: () => ({
    isEditing: false,
    inputValue: ''
  }),
  actions: {
    startEdit(value: number) {
        this.isEditing = true
        this.inputValue = String(value)
    },
    updateInput(val: string) {
        this.inputValue = val
    },
    cancelEdit() {
        this.isEditing = false
    }
  }
})
