<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import ToolBar from './components/layout/ToolBar.vue'
import Login from './app/auth/views/LoginView.vue'
const route = useRoute()

const isLogin = computed(() => {
  return route.name === 'login'
})
</script>

<template>
  <div>
    <Login v-if="isLogin"/>
    <ToolBar v-else/>
  </div>
</template>