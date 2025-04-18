import { reactive } from 'vue'
import { useAuthState } from '../../states/auth'

const loginState = () => {
  const model = reactive({
    email: null,
    password: null,
  })

  const store = useAuthState()

  const login = async () => {
    try {
      await store.login(
        { email: model.email, password: model.password },
      )
    } catch (err) {
      await Promise.reject(err)
    }
  }

  return {
    model,
    login,
  }
}

export { loginState }