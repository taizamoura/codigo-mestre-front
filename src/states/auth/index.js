import { defineStore } from "pinia";
import { get, isNil } from "lodash-es";

import { apolloClient, setAuthToken } from "../../gql/client";
import lStore from "../../support/store";

import { Login } from "./graphql/mutations.gql";
import { LoadUserData } from "./graphql/queries.gql";

const storeID = "auth";
const tokenKey = "auth:token";
const sessionKey = "auth:session";

export const loadToken = async () => await lStore.getItem(tokenKey);

export const useAuthState = defineStore(storeID, {
  state: () => {
    return {
      token: null,
      user: null,
      session: loadSessionFromLocalStorage(),
    };
  },
  getters: {
    isLogged(state) {
      return !(state.token == null);
    },
    nome({ user }) {
      return get(user, "nome");
    },
    id({ user }) {
      return get(user, "id");
    },
    admin({ user }) {
      return get(user, "admin");
    },
    institution({ user }) {
      return get(user, "institution");
    },
  },
  actions: {
    cleanSession() {
      this.session = {};
      this.token = null;
      this.user = null;
      localStorage.removeItem(sessionKey);
    },
    logout() {
      this.cleanSession();
      location.reload();
    },
    async login(params) {
      try {
        this.$patch({
          token: null,
        });

        const { data } = await apolloClient.mutate({
          mutation: Login,
          variables: {
            email: params.email,
            password: params.password,
          },
        });

        this.$patch({
          token: data?.login.token,
        });

        await this.loadUserData(data?.login.token);
      } catch (err) {
        await Promise.reject(err);
      }
    },
    async loadUserData(paramToken) {
      const token = paramToken ?? this.token;

      if (token == null) {
        this.cleanSession();
        return;
      }

      this.$patch({ token });

      try {
        const { data } = await apolloClient.query({
          query: LoadUserData,
        });

        const user = {
          id: data?.loadData?.id,
          nome: data?.loadData?.name,
          admin: data?.loadData?.admin,
          institution: data?.loadData?.institution,
          sex: data?.loadData?.sex,
        };

        this.$patch({
          user,
        });
      } catch (err) {
        this.logout();
        await Promise.reject(err);
      }
    },
    useSession(route, params) {
      this.session[route] = { ...this.session[route], ...params };
      localStorage.setItem(sessionKey, JSON.stringify(this.session));
    },
  },
});

function loadSessionFromLocalStorage() {
  const sessionData = localStorage.getItem(sessionKey);
  return !isNil(sessionData) ? JSON.parse(sessionData) : {};
}

export const authPlugin = async ({ store }) => {
  if (store.$id !== storeID) {
    return;
  }

  store.$subscribe((_, state) => {
    const token = state.token;
    setAuthToken(token);

    if (token != null) {
      void lStore.setItem(tokenKey, token);
      return;
    }

    void lStore.removeItem(tokenKey);
  });
};
