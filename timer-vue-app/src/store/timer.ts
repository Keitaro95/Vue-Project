import { defineStore } from 'pinia'

export const useTimerStore = defineStore('timer', {
    state: () => ({
        seconds: 0,
        isRunning: false,
        // 型アサーション
        mode: 'up' as 'up' | 'down',
        // setInterval関数によって返されるID（数値）を保持するためのプロパティ
        _intervalId: null as number | null
    }),
    actions: {
        setCountup() {
            this.mode = 'up'
            this.seconds = 0
            this.isRunning = false
        },
        setCountDown(sec: number) {
            this.mode = 'down'
            this.seconds = sec
            this.isRunning = false
        },
        start() {
            if (this.isRunning) return
            this.isRunning = true
            this._intervalId = window.setInterval(() => {
                this.tick()
            }, 1000)
        },
        stop() {
            this.isRunning = false
            // タイマーが動いているかどうかを確認
            if (this._intervalId) {
                // タイマーを停止
                clearInterval(this._intervalId)
                // IDをリセット
                this._intervalId = null
            }
        },
        reset() {
            if (this.mode === 'up') {
                this.seconds = 0
            }
            this.stop()
        },
        tick() {
            if (this.mode === 'up') {
                this.seconds++
            } else {
                if (this.seconds > 0) {
                    this.seconds--
                    if (this.seconds === 0) {
                        this.isRunning = false
                        this.stop()
                    }
                }
            }
            
        },

    }
})