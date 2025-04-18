import localforage from 'localforage'

const name = `codigo_mestre@${import.meta.env.MODE}`

localforage.config({
  name,
  storeName: name,
  description: 'CodigoMestre Web APP',
})

export default localforage