<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";

import { useAuthState } from "src/states/auth";
import RankingTable from "./components/RankingTable.vue";
import MetricsCard from "./components/MetricsCard.vue";
import GraphView from "./components/GraphView.vue";

const props = defineProps({
  solution: {
    type: Object,
    default: () => ({}),
  },
  ranking: {
    type: Array,
    default: () => [],
  },
  problemId: {
    type: String,
    required: true,
  },
});

const store = useAuthState();
const router = useRouter();

function toDesenv() {
  router.push({
    name: "dojo",
    params: { step: "desenvolvimento", problemId: props.problemId },
  });
}

const usersGrafos = computed(() => {
  return props.ranking.filter((item) => item?.user?.id !== store.user?.id);
});
</script>

<template>
  <div class="row">
    <div class="col-4">
      <MetricsCard :solution="props.solution" :ranking="ranking" />
      <q-card class="q-mt-md border">
        <q-card-section class="text-center bg-primary text-white q-pa-xs">
          <span class="text-h6">Ranking</span>
        </q-card-section>
        <RankingTable :items="ranking" class="ranking-table-class" />
      </q-card>

      <div class="row justify-start q-mt-md">
        <q-btn
          class="col border q-mb-md"
          color="primary"
          label="Tentar Novamente"
          icon="mdi-refresh"
          @click="toDesenv"
        />
      </div>
    </div>

    <div class="col-8 q-pl-md">
      <q-card class="border">
        <q-card-section class="text-center bg-primary text-white q-pa-xs">
          <span class="text-h6">Seu grafo de fluxo de controle</span>
        </q-card-section>
        <GraphView :graph="props?.solution?.graph" />
      </q-card>

      <div v-if="!!usersGrafos.length" class="solutions-card">
        <q-card
          :style="{ height: '55vh', overflowY: 'scroll' }"
          class="border q-mt-sm"
        >
          <q-card-section class="text-center bg-primary text-white q-pa-xs">
            <span class="text-h6">Grafos de outras soluções</span>
          </q-card-section>

          <q-card
            v-for="user in usersGrafos"
            :key="user?.user?.id"
            class="border"
          >
            <q-card-section
              class="bg-orange-8 text-white text-subtitle1 q-pa-xs text-bold text-center"
            >
              {{ user?.user?.name }}
            </q-card-section>
            <GraphView :graph="user?.graph" />
          </q-card>
        </q-card>
      </div>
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

.ranking-table-class {
  max-height: 160px;
  /* overflow-y: scroll; */
}

.solutions-card {
  max-height: 160px !important;
  /* overflow-y: scroll; */
}
</style>
