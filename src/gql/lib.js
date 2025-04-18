import { useAuthState } from '../states/auth'

export function getErrorCode(error) {
  const { result } = error.networkError
  const [err] = result?.errors ?? []
  return err?.extensions?.code ?? ''
}

function validateError(error) {
  const AUTH_ERROR = 'AUTHORIZATION_VALIDATION_FAILED'
  const errCode = getErrorCode(error)
  if (errCode === AUTH_ERROR) {
    const auth = useAuthState()
    auth.logout()
  }
}

async function handleErrors(
  operation,
  next,
) {
  return await new Promise(
    (
      resolve,
      reject,
    ) => {
      next(operation)
        .then(resolve)
        .catch((error) => {
          if (error.networkError) {
            validateError(error)
          }
          reject(error)
        })
    }
  )
}

export function addHandleErrorOnClient(
  apolloClient
) {
  return new Proxy(apolloClient, {
    get(
      target,
      prop,
      receiver
    ) {
      const origMethod = target[prop]
      if (typeof origMethod === 'function') {
        return async function (...args) {
          const operation = origMethod.apply(target, args)
          if (operation && typeof operation.then === 'function') {
            return await handleErrors(operation, (op) => op)
          }
          return operation
        }
      }
      return Reflect.get(target, prop, receiver)
    },
  })
}