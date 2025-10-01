// composables/useAuth.ts
import { useAuthStore } from "../stores/auth"
import { computed } from "vue"



export const useAuth = () => {
  const auth = useAuthStore()
  
  const login = async (username: string, password: string) => {
    // ログインロジック
  }
  
  const logout = () => {
    // ログアウトロジック
  }
  
  return { login, logout, user: computed(() => auth.username) }
}