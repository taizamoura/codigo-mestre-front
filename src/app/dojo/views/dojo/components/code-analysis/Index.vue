<script setup>
import RankingTable from "./components/RankingTable.vue";
import MetricsCard from "./components/MetricsCard.vue";

const props = defineProps({
  solution: {
    type: Object,
    default: () => ({}),
  },
});
</script>

<template>
  <q-card class="flex col border" flat bordered>
    <!-- <div class="svg-container" v-html="props.solution?.graphSVG"></div> -->
  </q-card>

  <div class="row q-mt-md">
    <MetricsCard :solution="props.solution"/>

    <q-card class="col-7 border" flat bordered>
      <RankingTable :items="[]"/>
    </q-card>
  </div>
</template>

<style scoped>
.editor-container {
  height: 300px;
  border: 2px solid #e0e0e0;
}

.border {
  border: 2px solid #b22222;
  border-radius: 8px;
}

.svg-container svg {
  width: 100%;
  height: auto;
  max-width: 100%;
  display: block;
}
</style>
