<script setup>
import { onMounted, ref, watch } from 'vue';
import Viz from '@aduh95/viz.js';

const props = defineProps({
  dot: {
    type: String,
    required: true
  }
});

const svg = ref('');

async function renderGraph() {
  try {
    svg.value = await Viz(props.dot, { format: 'svg' });
  } catch (e) {
    svg.value = '<p>Erro ao gerar grafo</p>';
    console.error(e);
  }
}

onMounted(renderGraph);
watch(() => props.dot, renderGraph);
</script>

<template>
  <div v-html="svg" class="cfg-graph"></div>
</template>

<style scoped>
.cfg-graph {
  overflow: auto;
  max-width: 100%;
  border: 1px solid #ccc;
  padding: 1rem;
}
</style>
