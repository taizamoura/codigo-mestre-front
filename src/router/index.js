import { includes } from 'lodash-es'
import { createRouter, createWebHistory } from 'vue-router'

import { useAuthState } from '../states/auth'
import routes from './routes'

const FREE_ROUTES = [
  'login',
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, _from, next) => {  
  const user = useAuthState()

  if (includes(FREE_ROUTES, to.name)) {
    next()
    return
  }

  if (user.isLogged) {
    next()
    return
  }

  next({ name: 'login' })
})

export default router