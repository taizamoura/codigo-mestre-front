import { createPinia as originalCreatePinia } from 'pinia'
import { authPlugin } from './auth'
import { useRootState } from './root'

const pinia = originalCreatePinia()

pinia.use(authPlugin)

const install = async (app) => {
  app.use(pinia)

  await useRootState().bootstrap()
}

export { install }