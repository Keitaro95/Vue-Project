// utils/auth.ts
export interface LoginCredentials {
  username: string
  password: string
}

export interface LoginResponse {
  success: boolean
  token?: string
  username?: string
  message?: string
}

export const loginApi = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  try {
    // 実際のAPIエンドポイントに置き換えてください
    const response = await $fetch<LoginResponse>('/api/auth/login', {
      method: 'POST',
      body: credentials
    })
    
    return response
  } catch (error) {
    console.error('Login API error:', error)
    
    // 開発環境用のダミーレスポンス
    if (import.meta.dev) {
      // 簡単な認証チェック（本番環境では使用しないでください）
      if (credentials.username && credentials.password) {
        return {
          success: true,
          token: btoa(`${credentials.username}:${credentials.password}`),
          username: credentials.username
        }
      }
    }
    
    return {
      success: false,
      message: 'ログインに失敗しました'
    }
  }
}

export const logoutApi = async (): Promise<void> => {
  try {
    await $fetch('/api/auth/logout', {
      method: 'POST'
    })
  } catch (error) {
    console.error('Logout API error:', error)
  }
}