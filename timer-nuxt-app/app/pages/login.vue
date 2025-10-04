<script setup lang="ts">
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()

// 既にログインしている場合はホームにリダイレクト
if (auth.token) {
  await navigateTo('/')
}

const handleLoginSuccess = () => {
  console.log('ログイン成功')
}

const handleLoginError = (error: string) => {
  console.error('ログインエラー:', error)
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <LoginFormAuth 
      redirect-to="/"
      @login-success="handleLoginSuccess"
      @login-error="handleLoginError"
    />
  </div>
</template>

