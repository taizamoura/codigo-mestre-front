const Dojo = () => 
  import(/* webpackChunkName: "auth" */ "./views/dojo/Index.vue");

const ProblemsList = () => 
  import(/* webpackChunkName: "auth" */ "./views/problems/Index.vue");

export default () => {
  return [
    {
      path: "/dojo/problemas",
      component: ProblemsList,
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