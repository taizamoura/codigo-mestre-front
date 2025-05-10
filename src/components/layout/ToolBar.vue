<script setup>
import { ref } from "vue";
import MenuItem from "./MenuItem.vue";
import { useAuthState } from "src/states/auth";

const store = useAuthState()

const drawer = ref(false);
function toggleDrawer() {
  drawer.value = !drawer.value;
}

const name = ref(store.user?.nome);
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
        <q-btn flat round dense icon="logout" @click="store.logout"/>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawer" show-if-above bordered class="bg-secondary text-white shadow-2" elevated>
      <div class="flex items-center q-pa-md">
        <q-avatar v-if="name" color="primary" text-color="white" size="2.6rem">
          <span class="text-bold">{{ name[0] }}</span>
        </q-avatar>
        <span class="text-subtitle1 text-bold q-ml-md">{{ name }}</span>
      </div>

        <q-separator />

        <div class="q-mb-xl q-pb-sm">
          <MenuItem
            is-dense
            icon="mdi-home"
            :label="$t('login.initial')"
            class="cursor-pointer q-py-md"
            to="/dashboard"
          />
          <q-separator />

          <MenuItem
            is-dense
            icon="mdi-sword-cross"
            :label="$t('dojo.title')"
            class="cursor-pointer q-py-md"
            to="/dojo/problemas"
          />

          <q-separator />

          <!-- <MenuItem
            is-dense
            icon="mdi-cog"
            :label="$t('configuration.title')"
            class="cursor-pointer q-py-md"
          /> -->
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
  background-color: #FFF8F5;
  min-height: 100vh;
}
</style>
