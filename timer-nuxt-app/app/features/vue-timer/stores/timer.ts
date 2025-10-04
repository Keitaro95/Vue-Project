import { defineStore } from 'pinia'

// 定数の定義（UPPER_SNAKE_CASE）
const TIMER_INTERVAL_MS = 1000
const INITIAL_SECONDS = 0
const TIMER_MODE_UP = 'up' as const
const TIMER_MODE_DOWN = 'down' as const

export const useTimerStore = defineStore('timer', {
    state: () => ({
        seconds: INITIAL_SECONDS,
        isRunning: false,
        // 型アサーション
        mode: TIMER_MODE_UP as 'up' | 'down',
        // setInterval関数によって返されるID（数値）を保持するためのプロパティ
        _intervalId: null as number | null
    }),
    actions: {
        setCountup() {
            this.mode = TIMER_MODE_UP
            this.seconds = INITIAL_SECONDS
            this.isRunning = false
        },
        setCountDown(sec: number) {
            this.mode = TIMER_MODE_DOWN
            this.seconds = sec
            this.isRunning = false
        },
        start() {
            if (this.isRunning) return
            this.isRunning = true
            this._intervalId = window.setInterval(() => {
                this.tick()
            }, TIMER_INTERVAL_MS)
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
            if (this.mode === TIMER_MODE_UP) {
                this.seconds = INITIAL_SECONDS
            }
            this.stop()
        },
        tick() {
            if (this.mode === TIMER_MODE_UP) {
                this.seconds++
            } else {
                if (this.seconds > 0) {
                    this.seconds--
                    if (this.seconds === INITIAL_SECONDS) {
                        this.isRunning = false
                        this.stop()
                    }
                }
            }
            
        },

    }
})