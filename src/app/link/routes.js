const Link = () => 
  import(/* webpackChunkName: "auth" */ "./Index.vue");

export default () => {
  return [
    {
      path: "/questionario",
      component: Link,
      name: "questionario",
    },
  ]
}