import { createPinia } from 'pinia'
import { authPlugin } from '../states/auth'
import { useRootState } from '../states/root'

export default async ({ app }) => {
  const pinia = createPinia()

  pinia.use(authPlugin)

  app.use(pinia)

  await useRootState().bootstrap()
}