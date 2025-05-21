<script setup>
import Viz from "viz.js";
import { onMounted, ref, watch } from "vue";
import { Module, render } from "viz.js/full.render.js";

const props = defineProps({
  graph: {
    type: String,
    required: true,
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
    const svg = await viz.renderString(cleanDot(props?.graph));
    console.log({ svg });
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
  () => props?.graph,
  () => {
    renderGraph();
  }
);
</script>

<template>
  <div class="q-px-md graph-wrapper" ref="graphContainer">
    {{ graphContainer }}
  </div>
</template>

<style scoped>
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
