import { routes as authRoutes } from '../app/auth'
import { routes as dashboardRoutes } from '../app/dashboard'
const routes = [
  {
    path: '/',
    redirect: () => ({ name: 'dashboard' }),
  },
  ...authRoutes(),
  ...dashboardRoutes()
]

export default routes
