import { defineStore } from 'pinia'
import { useCookie } from '#app'


export const useAuthStore = defineStore('auth', {
    state: () => ({
        username: '' as string,
        token: '' as string
    }),
    actions: {
        login(username: string, token: string) {
            // トークンとユーザー名を設定
            this.username = username
            this.token = token
            const tokenCookie = useCookie('token')
            tokenCookie.value = token
        },
        logout() {
            this.username = ''
            this.token = ''
            const tokenCookie = useCookie('token')
            tokenCookie.value = null
        },
        initFromCookie() {
            const tokenCookie = useCookie('token')
            if (tokenCookie.value) {
                this.token = tokenCookie.value
                const decoded = atob(this.token)
                this.username = decoded.split(':')[0] || ''
            }
        }
    }
})