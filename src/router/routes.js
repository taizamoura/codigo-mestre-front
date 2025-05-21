import { routes as authRoutes } from '../app/auth'
import { routes as dashboardRoutes } from '../app/dashboard'
import { routes as dojoRoutes } from '../app/dojo'
import { routes as linkRoutes } from '../app/link'
const routes = [
  {
    path: '/',
    redirect: () => ({ name: 'dashboard' }),
  },
  ...authRoutes(),
  ...dashboardRoutes(),
  ...dojoRoutes(),
  ...linkRoutes(),
]

export default routes
