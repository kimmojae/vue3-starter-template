import { defineStore } from 'pinia'

interface User {
  id: string
  name: string
  email: string
}

export const useAuthStore = defineStore(
  'auth',
  () => {
    const token = ref<string | null>(null)
    const user = ref<User | null>(null)

    const isAuthenticated = computed(() => !!token.value)

    const setAuth = (authToken: string, authUser: User) => {
      token.value = authToken
      user.value = authUser
    }

    const clearAuth = () => {
      token.value = null
      user.value = null
    }

    return { token, user, isAuthenticated, setAuth, clearAuth }
  },
  {
    persist: true,
  },
)
