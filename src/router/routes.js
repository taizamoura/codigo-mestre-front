import { routes as authRoutes } from '../app/auth'
import { routes as dashboardRoutes } from '../app/dashboard'
import { routes as dojoRoutes } from '../app/dojo'

const routes = [
  {
    path: '/',
    redirect: () => ({ name: 'dashboard' }),
  },
  ...authRoutes(),
  ...dashboardRoutes(),
  ...dojoRoutes(),
]

export default routes
