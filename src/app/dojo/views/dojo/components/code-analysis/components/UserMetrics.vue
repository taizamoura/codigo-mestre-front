<script setup>
import { computed } from "vue";

const props = defineProps({
  solution: {
    type: Object,
    default: () => ({}),
  },
});
// const firstName = ref(props.solution?.user?.name.split(" ")[0]);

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
  <div>
    <span class="text-bold q-pl-sm"> {{ props.solution?.user?.name }}</span>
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
  </div>
</template>
