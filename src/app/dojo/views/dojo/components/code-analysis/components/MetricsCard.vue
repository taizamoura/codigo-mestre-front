<script setup>
import { computed, ref } from "vue";

import { useAuthState } from "src/states/auth";

const store = useAuthState();
const name = ref(store.user?.nome);
const firstName = name.value.split(" ")[0];
const props = defineProps({
  solution: {
    type: Object,
    default: () => ({}),
  },
  ranking: {
    type: Array,
    default: () => [],
  },
});

const rank = computed(() => {
  return props.ranking.find((item) => item?.user.id === store.user?.id);
});

const time = computed(() => {
  return props.solution?.executionTimeSeconds
    ? props.solution?.executionTimeSeconds.toString().replace(".", ",")
    : 0;
});

const average = computed(() => {
  return props.solution?.average
    ? props.solution?.average.toFixed(2).replace(".", ",")
    : 0;
});
</script>

<template>
  <q-card class="border">
    <q-card-section class="text-center bg-primary text-white q-pa-xs">
      <span class="text-h6">Resultado</span>
    </q-card-section>
    <q-card-section class="padding">
      <div class="row">
        <div class="text">
          <q-avatar color="orange-8" text-color="white" size="4rem">
            <span class="text-bold">{{ name[0] }}</span>
          </q-avatar>
        </div>

        <div class="q-ml-sm column">
          <div class="text-h6 text-bold q-mt-xs">{{ rank?.rank }}º LUGAR</div>
          <div class="text-center text-subtitle2">
            Ótimo trabalho, {{ firstName }}!
          </div>
        </div>
      </div>

      <div class="column">
        <div class="text-caption bg-blue-grey-1 q-mt-xs">
          <span class="text-bold q-pl-sm">Complexidade ciclomática:</span>
          {{ props.solution?.cyclomaticComplexity }}
        </div>
        <div class="text-caption">
          <span class="text-bold q-pl-sm">Comandos de desvios:</span>
          {{ props.solution?.controlFlowCommands }}
        </div>
        <div class="text-caption bg-blue-grey-1">
          <span class="text-bold q-pl-sm">Operadores lógicos:</span>
          {{ props.solution?.logicalOperators }}
        </div>
        <div class="text-caption">
          <span class="text-bold q-pl-sm">Operadores comparativos:</span>
          {{ props.solution?.comparisonsOperators }}
        </div>
        <div class="text-caption bg-blue-grey-1">
          <span class="text-bold q-pl-sm">Variáveis declaradas:</span>
          {{ props.solution?.variables }}
        </div>
        <div class="text-caption">
          <span class="text-bold q-pl-sm">Linhas úteis:</span>
          {{ props.solution?.lines }}
        </div>
        <div class="text-caption bg-blue-grey-1">
          <span class="text-bold q-pl-sm">Tempo de execução (segundos):</span>
          {{ time }}
        </div>

        <div class="text-bold text-subtitle1">
          <span class="q-pl-sm">Média:</span>
          {{ average }}
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<style scoped>
.padding {
  padding-top: 10px;
  padding-bottom: 6px;
}
</style>
