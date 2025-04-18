import {
  ApolloClient,
  createHttpLink,
  InMemoryCache,
} from '@apollo/client/core'

import { getDatasource } from '../support/datasource'
import { addHandleErrorOnClient } from './lib'

const meta = document.querySelector('meta[name="config_backend_host"]')
const content = meta?.getAttribute('content') || ''

export const GRAPHQL_API_URL =
  Boolean(content) && content !== '@unknown-host' ? content : '/api'

const createLink = (opts) => {
  return createHttpLink({ uri: GRAPHQL_API_URL, ...opts })
}

export const setAuthToken = (token) => {
  const options = {
    headers: {
      datasource: getDatasource(),
      'Access-Control-Allow-Origin': '*',
    },
  }

  if (token != null) {
    options.headers.Authorization = token
  }

  apolloClient.setLink(createLink(options))
}

const cache = new InMemoryCache({})

const apolloClientRaw = new ApolloClient({
  cache,
  link: createLink({
    headers: {
      datasource: getDatasource(),
      'Access-Control-Allow-Origin': '*',
    },
  }),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'network-only',
    },
  },
})

export const apolloClient = addHandleErrorOnClient(apolloClientRaw)