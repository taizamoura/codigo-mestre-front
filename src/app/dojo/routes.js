const Dojo = () => 
  import(/* webpackChunkName: "auth" */ "./views/DojoIndex.vue");

const ProblemasLista = () => 
  import(/* webpackChunkName: "auth" */ "./views/ProblemsList.vue");

export default () => {
  return [
    {
      path: "/dojo/problemas",
      component: ProblemasLista,
      name: "problems-list",
    },
    {
      path: "/dojo/desenvolvimento/:problemId",
      component: Dojo,
      name: "dojo-desenvolvimento",
      props: true,
    }
  ]
}