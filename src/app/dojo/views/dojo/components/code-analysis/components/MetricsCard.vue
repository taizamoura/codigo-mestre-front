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
</script>

<template>
  <q-card class="border">
    <q-card-section class="text-center bg-primary text-white q-pa-xs">
      <span class="text-h6">Resultado</span>
    </q-card-section>
    <q-card-section class="row">
      <div class="col-4 row justify-center">
        <q-avatar color="orange-8" text-color="white" size="5rem">
          <span class="text-bold">{{ name[0] }}</span>
        </q-avatar>

        <div class="text-center text-subtitle2 q-mt-xs">
          Ótimo trabalho, {{ firstName }}!
        </div>

        <div class="text-center text-subtitle2 q-mt-xs">
          <q-separator color="orange" class="q-my-md" />
        </div>

        <div class="text-center text-subtitle2 q-mt-xs">
          Que tal tentar melhorar a sua solução?
        </div>
      </div>

      <div class="col-7 row column justify-center q-ml-md">
        <div class="text-h6 q-mt-xs">{{ rank?.rank }}º LUGAR</div>
        <div class="text-caption q-mt-xs text-bold">
          CC: {{ props.solution?.cyclomaticComplexity }}
        </div>
        <div class="text-caption q-mt-xs text-bold">
          Desvios: {{ props.solution?.controlFlowCommands }}
        </div>
        <div class="text-caption q-mt-xs text-bold">
          Op. Lógicos: {{ props.solution?.logicalOperators }}
        </div>
        <div class="text-caption q-mt-xs text-bold">
          Op. Comparativos: {{ props.solution?.comparisonsOperators }}
        </div>
        <div class="text-caption q-mt-xs text-bold">
          Variáveis: {{ props.solution?.variables }}
        </div>
        <div class="text-caption q-mt-xs text-bold">
          Linhas Úteis: {{ props.solution?.lines }}
        </div>
        <div class="text-caption q-mt-xs text-bold">
          T. de Execução: {{ props.solution?.executionTimeSeconds }}
        </div>
        <div class="text-subtitle1 q-mt-xs text-bold">
          Pontução Total: {{ props.solution?.average }}
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>
