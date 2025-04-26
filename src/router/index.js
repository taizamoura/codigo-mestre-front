import { includes } from 'lodash-es'
import { createRouter, createWebHistory } from 'vue-router'

import { useAuthState } from '../states/auth'
// import { notifyNegative } from '@partithura/helpers/notify'
import routes from './routes'
// import { i18n } from '../boot/i18n'

const FREE_ROUTES = [
  'login',
  'dashboard',
  'problems-list'
]

const FREE_ROUTES_IF_IS_LOGGED = ['dashboard']

// const { t } = i18n.global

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
    if (
      includes(FREE_ROUTES_IF_IS_LOGGED, to.name)
    ) {
      next()
      return
    }

    // if (!includes(user.rotinas, to.name)) {
    //   // notifyNegative(t('login.semPermissão'))

    //   next('/dashboard')
    //   return
    // }

    next()
    return
  }

  next({ name: 'login' })
})

export default router