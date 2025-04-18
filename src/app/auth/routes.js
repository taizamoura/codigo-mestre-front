const Login = () => 
  import(/* webpackChunkName: "auth" */ "./views/LoginView.vue");

export default () => {
  return [
    {
      path: "/login",
      component: Login,
      name: "login",
    }
  ]
}