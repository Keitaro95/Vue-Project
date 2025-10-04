<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { loginApi, type LoginCredentials } from '../../utils/auth'

interface Props {
  redirectTo?: string
}

interface Emits {
  (e: 'login-success'): void
  (e: 'login-error', error: string): void
}

const props = withDefaults(defineProps<Props>(), {
  redirectTo: '/'
})

const emit = defineEmits<Emits>()

// リアクティブな状態管理
const username = ref('')
const password = ref('')
const isLoading = ref(false)
const errorMessage = ref('')

const auth = useAuthStore()

const validateForm = (): boolean => {
  if (!username.value.trim()) {
    errorMessage.value = 'ユーザー名を入力してください'
    return false
  }
  
  if (!password.value.trim()) {
    errorMessage.value = 'パスワードを入力してください'
    return false
  }
  
  if (password.value.length < 4) {
    errorMessage.value = 'パスワードは4文字以上で入力してください'
    return false
  }
  
  return true
}

const handleSubmit = async () => {
  errorMessage.value = ''
  
  if (!validateForm()) {
    return
  }
  
  isLoading.value = true
  
  try {
    const credentials: LoginCredentials = {
      username: username.value.trim(),
      password: password.value
    }
    
    const response = await loginApi(credentials)
    
    if (response.success && response.token && response.username) {
      // Piniaストアにログイン情報を保存
      auth.login(response.username, response.token)
      
      emit('login-success')
      
      // ページリダイレクト
      await navigateTo(props.redirectTo)
    } else {
      const error = response.message || 'ログインに失敗しました'
      errorMessage.value = error
      emit('login-error', error)
    }
  } catch (error) {
    const errorMsg = 'ネットワークエラーが発生しました'
    errorMessage.value = errorMsg
    emit('login-error', errorMsg)
    console.error('Login error:', error)
  } finally {
    isLoading.value = false
  }
}

const clearForm = () => {
  username.value = ''
  password.value = ''
  errorMessage.value = ''
}

// フォームリセット用の公開メソッド
defineExpose({
  clearForm
})
</script>

<template>
  <div class="max-w-md mx-auto">
    <div class="bg-white p-8 rounded-lg shadow-md border">
      <h1 class="text-2xl font-bold text-center mb-6 text-gray-800">
        ログイン
      </h1>
      
      <!-- エラーメッセージ -->
      <div 
        v-if="errorMessage" 
        class="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md"
        role="alert"
      >
        {{ errorMessage }}
      </div>
      
      <form class="space-y-4" @submit.prevent="handleSubmit">
        <!-- ユーザー名入力 -->
        <div>
          <label for="username" class="block text-sm font-medium text-gray-700 mb-1">
            ユーザー名
          </label>
          <input
            id="username"
            v-model="username"
            type="text"
            autocomplete="username"
            :disabled="isLoading"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            placeholder="ユーザー名を入力"
            required
          >
        </div>
        
        <!-- パスワード入力 -->
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
            パスワード
          </label>
          <input
            id="password"
            v-model="password"
            type="password"
            autocomplete="current-password"
            :disabled="isLoading"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            placeholder="パスワードを入力"
            required
          >
        </div>
        
        <!-- ログインボタン -->
        <button
          type="submit"
          :disabled="isLoading"
          class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed"
        >
          <span v-if="isLoading" class="flex items-center justify-center">
            <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            ログイン中...
          </span>
          <span v-else>ログイン</span>
        </button>
      </form>
      
      <!-- 追加のリンク -->
      <div class="mt-6 text-center">
        <p class="text-sm text-gray-600">
          アカウントをお持ちでない場合は
          <NuxtLink 
            to="/register" 
            class="text-blue-600 hover:text-blue-800 underline font-medium"
          >
            新規登録
          </NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* スピナーアニメーション */
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

/* フォーカス状態の改善 */
input:focus {
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

button:focus {
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}
</style>
