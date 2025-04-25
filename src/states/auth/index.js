import{ defineStore } from 'pinia';
import { get, isNil } from 'lodash-es';

import { apolloClient, setAuthToken } from '../../gql/client';
import lStore from '../../support/store'

import { Login } from './graphql/mutations.gql'

const storeID = 'auth'
const tokenKey = 'auth:token'
const sessionKey = 'auth:session'


export const loadToken = async () =>
  await lStore.getItem(tokenKey)

export const useAuthState = defineStore(storeID, {
  state: () => {
    return {
      token: null,
      user: null,
      slugs: [],
      session: loadSessionFromLocalStorage(),
      // menu: filter(
      //   map(MENU, (modulo) => {
      //     return {
      //       ...modulo,
      //       routines: filter(
      //         modulo.routines,
      //         (routine) => routine.noNeedLogin === true
      //       ),
      //     }
      //   }),
      //   (modulo) => !isEmpty(modulo.routines)
      // ),
    }
  },
  getters: {
    isLogged(state) {
      return !(state.token == null)
    },
    nome({ user }) {
      return get(user, 'nome')
    },
    id({ user }) {
      return get(user, 'id')
    },
    administrador({ user }) {
      return get(user, 'administrador')
    },
    rotinas({ slugs }) {
      return slugs
    },
    funcionario({ user }) {
      return get(user, 'funcionario')
    },
  },
  actions: {
    cleanSession() {
      this.session = {}
      this.token = null
      this.user = null
      this.slugs = []
      localStorage.removeItem(sessionKey)
    },
    logout() {
      this.cleanSession()
      location.reload()
    },
    async login(params) {
      try {
        this.$patch({
          token: null,
        }) 

        const { data } = await apolloClient.mutate({
          mutation: Login,
          variables: {
            email: params.email,
            password: params.password,
          },
        })

        this.$patch({
          token: data?.login.token,
        })

        // await this.loadUserData(
        //   data?.login?.token,
        // )
      } catch (err) {
        await Promise.reject(err)
      }
    },
    async loadUserData(
      paramToken,
    ) {
      const token = paramToken ?? this.token

      if (token == null) {
        this.cleanSession()
        return
      }

      this.$patch({ token })

      // try {
      //   const { data } = await apolloClient.query({
      //     query: UserDataDocument,
      //   })

      //   const user = {
      //     id: data?.user?.id,
      //     nome: data?.user?.nome,
      //     matricula: data?.user?.funcionarioMatricula,
      //     administrador: data?.user?.administrador,
      //     cpf: data.user?.cpf,
      //     needToUpdatePassword:
      //       needUpdatePassword ?? data?.user?.senhaAlterada === false,
      //     funcionario: data?.user.funcionario,
      //   }

      //   this.$patch({
      //     user,
      //   })

      //   await this.loadUserSlugs(data?.user?.id)
      // } catch (err) {
      //   this.logout()

      //   await Promise.reject(err)
      // }
    },
    async loadUserSlugs(userId) {
      if (userId == null) {
        this.logout()
        return
      }

      // try {
      //   const { data } = await apolloClient.query({
      //     query: GetSlugsByUserDocument,
      //     variables: {
      //       userId: Number(userId),
      //     },
      //   })

      //   this.$patch({
      //     slugs: data?.slugs,
      //   })

      //   this.loadMenu(data?.slugs)
      // } catch (err) {
      //   this.logout()

      //   await Promise.reject(err)
      // }
    },
    loadMenu(slugs) {
      console.log({ slugs })
      // const userHasSlug = (slug) => {
      //   return includes(slugs, slug)
      // }

      // const hasPermissionToSlug = ({ slug }) => {
      //   return userHasSlug(slug) || this.user?.administrador === true
      // }

      // this.$patch({
      //   menu: filter(
      //     map(MENU, (modulo) => {
      //       return {
      //         ...modulo,
      //         routines: filter(
      //           modulo.routines,
      //           (routine) =>
      //             hasPermissionToSlug(routine) ||
      //             routine.noNeedLogin === true ||
      //             routine.freeRoute === true
      //         ),
      //       }
      //     }),
      //     (modulo) => !isEmpty(modulo.routines)
      //   ),
      // })
    },
    useSession(route, params) {
      this.session[route] = { ...this.session[route], ...params }
      localStorage.setItem(sessionKey, JSON.stringify(this.session))
    },
  },
})

function loadSessionFromLocalStorage() {
  const sessionData = localStorage.getItem(sessionKey)
  return !isNil(sessionData) ? JSON.parse(sessionData) : {}
}

export const authPlugin = async ({ store }) => {
  if (store.$id !== storeID) {
    return
  }

  store.$subscribe((_, state) => {
    const token = (state).token
    setAuthToken(token)

    if (token != null) {
      void lStore.setItem(tokenKey, token)
      return
    }

    void lStore.removeItem(tokenKey)
  })
}