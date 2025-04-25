const Dojo = () => 
  import(/* webpackChunkName: "auth" */ "./views/DojoIndex.vue");

export default () => {
  return [
    {
      path: "/dojo",
      component: Dojo,
      name: "dashboard",
    }
  ]
}