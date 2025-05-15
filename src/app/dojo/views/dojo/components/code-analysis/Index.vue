<script setup>
import Viz from "viz.js";
import { onMounted, ref, watch } from "vue";
import { Module, render } from "viz.js/full.render.js";

import RankingTable from "./components/RankingTable.vue";
import MetricsCard from "./components/MetricsCard.vue";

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

const graphContainer = ref(null);
let viz;
const renderGraph = async () => {
  if (!viz) {
    viz = new Viz({ Module, render });
  }

  try {
    const cleanDot = (dot) => {
      return dot
        .replace(/\r\n/g, "\n") // converte \r\n para \n
        .replace(/\t/g, "  ") // substitui tabs por espaços
        .trim(); // remove espaços extras no início/fim
    };
    const svg = await viz.renderString(cleanDot(props.solution?.graph));
    if (graphContainer.value) {
      graphContainer.value.innerHTML = svg;
    }
  } catch (error) {
    console.error("Erro ao renderizar o grafo:", error);
  }
};

onMounted(() => {
  renderGraph();
});

watch(
  () => props.solution?.graph,
  () => {
    renderGraph();
  }
);
</script>

<template>
  <div class="row">
    <div class="col-4">
      <MetricsCard :solution="props.solution" :ranking="ranking" />
      <q-card flat class="q-mt-md border">
        <q-card-section class="text-center bg-primary text-white q-pa-xs">
          <span class="text-h6">Ranking</span>
        </q-card-section>
        <RankingTable :items="ranking" />
      </q-card>

      <div class="row justify-start">
        <q-btn
          class="q-mb-md"
          color="primary"
          label="Tentar Novamente"
          icon="mdi-refresh"
        />
      </div>
    </div>

    <div class="col-8 q-pl-md">
      <q-card class="border">
        <q-card-section class="text-center bg-primary text-white q-pa-xs">
          <span class="text-h6">Seu resultado</span>
        </q-card-section>
        <div class="q-pa-md graph-wrapper" ref="graphContainer"></div>
      </q-card>
    </div>
  </div>
</template>

<style scoped>
.editor-container {
  height: 300px;
  border: 2px solid #e0e0e0;
}

.border {
  border-radius: 8px;
}

.svg-container svg {
  width: 100%;
  height: auto;
  max-width: 100%;
  display: block;
}

/* .graph-wrapper svg {
  transform: scale(0.8);
  transform-origin: top left;
  border-radius: 8px;
} */

.graph-wrapper {
  width: 100%;
  overflow-x: auto; /* Garante que nada estoure */
}

.graph-wrapper svg {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 0 auto;
  border-radius: 8px;
}
</style>
