import { defineStore } from 'pinia'
import { loadToken, useAuthState } from './auth'

export const useRootState = defineStore('root', {
  state: () => {
    return {
      ready: false,
    }
  },
  actions: {
    async bootstrap() {
      if (this.ready) {
        return
      }

      const auth = useAuthState()

      try {
        const token = await loadToken()
        await auth.loadUserData(token)
      } catch (err) {
        console.warn(err)
      } finally {
        this.$patch({ ready: true })
      }
    },
  },
})