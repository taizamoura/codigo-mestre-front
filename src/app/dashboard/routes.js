const Dashboard = () => 
  import(/* webpackChunkName: "auth" */ "./views/DashboardView.vue");

export default () => {
  return [
    {
      path: "/dashboard",
      component: Dashboard,
      name: "dashboard",
    }
  ]
}