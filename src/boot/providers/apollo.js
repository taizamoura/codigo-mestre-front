// import { setContext } from '@apollo/client/link/context';
// import { createUploadLink } from 'apollo-upload-client';
// import { ApolloLink } from '@apollo/client/link/core';
// import { InMemoryCache } from '@apollo/client/cache';
// import { onError } from '@apollo/client/link/error';
// import { ApolloClient } from '@apollo/client/core';
// import { isEmpty, get, forEach } from 'lodash-es';
// import VueApollo from 'vue-apollo';

// const buildLinks = ({ store, router }) => {
//   const authFlowLink = setContext(async () => {
//     const { token, datasource } = store.state.auth;

//     const headers = { datasource };

//     if (!isEmpty(token)) {
//       headers.authorization = `Bearer ${token}`;
//     }

//     return { headers };
//   });

//   const errorLink = onError(({ graphQLErrors }) => {
//     forEach(graphQLErrors, err => {
//       const code = get(err, ['extensions', 'code']);

//       const isAuthError = code === 'UNAUTHENTICATED';

//       if (isAuthError) {
//         router.replace({
//           name: 'auth.login',
//         });

//         store.dispatch('auth/logout').catch(console.warn); // eslint-disable-line no-console
//       }

//       const isPermissionError = code === 'PERMISSION_ERROR';

//       if (isPermissionError) {
//         router.replace({
//           name: 'dashboard.index',
//         });

//         store.dispatch('callAlert', {
//           type: 'error',
//           message: 'Você não têm permissão para acessar essa funcionalidade',
//         });
//       }

//       // store.dispatch('callAlert', { type: 'error', message: err.message })
//     });
//   });

//   return [authFlowLink, errorLink];
// };

// export default async ({ app, Vue, store, router }) => {
//   const links = buildLinks({ store, router });

//   const apolloClient = new ApolloClient({
//     name: 'partithura-web-app',
//     cache: new InMemoryCache({  
//       resultCaching: false,
//     }),
//     link: ApolloLink.from([
//       ...links,
//       createUploadLink({
//         uri: store.state.auth.serverUrl,
//       }),
//     ]),
//     defaultOptions: {
//       watchQuery: {
//         fetchPolicy: 'no-cache',
//       },
//       query: {
//         fetchPolicy: 'no-cache',
//       },
//     },
//   });

//   Object.defineProperty(store, '$apollo', {
//     get: () => apolloClient,
//   });

//   Vue.use(VueApollo);

//   const apolloProvider = new VueApollo({
//     defaultClient: apolloClient,
//   });

//   app.apolloProvider = apolloProvider;
// };
