<script setup>
import { first } from "lodash";
import { computed, ref } from "vue";
import MenuItem from "./MenuItem.vue";
import { useAuthState } from "src/states/auth";

const store = useAuthState();

const drawer = ref(false);
function toggleDrawer() {
  drawer.value = !drawer.value;
}

const name = ref(store.user?.nome);
const institution = ref(store.user?.institution);

const imageAvatar = computed(() => {
  return `/img/avatar-${store.user.sex.toLowerCase()}.png`;
});

const nameAvatar = computed(() => {
  if (name.value.length > 16) {
    return (
      name.value.split(" ")[0] + " " + first(name.value.split(" ")[1]) + "."
    );
  }
  return name.value;
});
</script>

<template>
  <q-layout virew="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar class="bg-primary text-white">
        <q-btn flat round dense icon="menu" @click="toggleDrawer" />
        <q-toolbar-title>
          <div class="row justify-start q-mb-none">
            <img class="col-2" src="/img/codigo-mestre.png" />
          </div>
        </q-toolbar-title>
        <q-btn flat round dense icon="logout" @click="store.logout" />
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="drawer"
      show-if-above
      bordered
      class="bg-secondary text-white shadow-2"
      elevated
      width="250"
    >
      <div class="flex items-center q-pa-md">
        <q-avatar v-if="name" color="primary" text-color="white" size="4rem">
          <img class="col-10" :src="imageAvatar" />
        </q-avatar>
        <div class="column">
          <span class="text-subtitle1 text-bold q-ml-md">{{ nameAvatar }}</span>
          <span class="q-ml-md q-pt-none">{{ institution }}</span>
        </div>
      </div>

      <q-separator />

      <div class="q-pa-md">
        <MenuItem
          is-dense
          icon="mdi-home"
          :label="$t('login.initial')"
          class="cursor-pointer q-mb-md menu-item"
          to="/dashboard"
        />

        <MenuItem
          is-dense
          icon="mdi-sword-cross"
          :label="$t('dojo.title')"
          class="cursor-pointer menu-item"
          to="/dojo/problemas"
        />
      </div>
    </q-drawer>

    <q-page-container class="background">
      <slot>
        <router-view />
      </slot>
    </q-page-container>
  </q-layout>
</template>

<style scoped>
.background {
  background-color: #fff8f5;
  min-height: 100vh;
}

.menu-item {
  border-radius: 12px;
  padding: 10px 10px;
}
</style>
