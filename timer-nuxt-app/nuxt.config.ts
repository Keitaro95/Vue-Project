// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // 新しいディレクトリ構造に対応
  srcDir: 'app/',
  
  imports: {
    autoImport: true
  },
  
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
    {
      path: '~/features/*/components',
      pathPrefix: false,
    }
  ],
  
  css: ['~/assets/css/main.css'],
  
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@pinia/nuxt'
  ],
  
  // 型安全性の向上
  typescript: {
    strict: true,
    typeCheck: true
  },
  
  // 開発ツール
  devtools: { enabled: true },
  
  // 互換性設定
  compatibilityDate: '2025-07-15'
})