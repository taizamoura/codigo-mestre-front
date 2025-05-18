<script setup>
import { ref, onMounted, computed, watch } from "vue";
import { useRouter } from "vue-router";

import { apolloClient } from "../../../../gql/client";
import {
  GetProblem,
  GetSolution,
  GetRankingByProblem,
} from "../../graphql/queries.gql";
import { AnalyzeProblem } from "../../graphql/mutations.gql";
import AlertCard from "../../../../components/AlertCard.vue";
import { SUCCESS_CODE } from "../../lib";
import DevelopmentSpace from "./components/development-space/Index.vue";
import CodeAnalysis from "./components/code-analysis/Index.vue";
import { notifyNegative, notifyPositive } from "src/helpers/notify";

const ROUTES = {
  desenvolvimento: "desenvolvimento",
  solucao: "solucao",
};

const props = defineProps({
  problemId: {
    type: String,
    required: true,
  },
  solutionId: {
    type: String,
    default: "",
  },
});

const router = useRouter();
const problem = ref(null);
const isLoadingAnalysis = ref(false);
const codeAnalysis = ref(null);
const codeSolution = ref(null);
const ranking = ref([]);

const currentRouteStep = computed(() => {
  return router.currentRoute.value.params.step;
});

const isDesenvolvimento = computed(() => {
  return currentRouteStep.value === ROUTES.desenvolvimento;
});

const isSolucao = computed(() => {
  return currentRouteStep.value === ROUTES.solucao;
});

const showAlertCard = computed(() => {
  return isDesenvolvimento.value && codeAnalysis.value?.code !== SUCCESS_CODE;
});

const codeFeedback = computed(() => {
  if (codeAnalysis.value) {
    const { status, message } = codeAnalysis.value;

    return {
      type: "negative",
      icon: "mdi-close-circle-outline",
      title: status,
      text: message,
    };
  }
  return null;
});

async function submit({ language, code }) {
  isLoadingAnalysis.value = true;
  codeAnalysis.value = null;
  apolloClient
    .mutate({
      mutation: AnalyzeProblem,
      variables: {
        input: {
          problemId: props.problemId,
          languageId: language.id,
          code,
        },
      },
    })
    .then((response) => {
      const result = response.data.analysis;
      codeAnalysis.value = result.response;

      if (codeAnalysis.value?.code === SUCCESS_CODE) {
        router.push({
          name: "dojo",
          params: {
            step: "solucao",
            problemId: props.problemId,
            solutionId: response?.data?.analysis?.solution?.id,
          },
        });
        notifyPositive("Seu código passou nos testes!");
      }
    })
    .catch(() => {
      notifyNegative("Houve um erro ao analisar o código");
    })
    .finally(() => {
      isLoadingAnalysis.value = false;
    });
}

async function getProblem() {
  apolloClient
    .query({
      query: GetProblem,
      variables: {
        id: props.problemId,
      },
    })
    .then((response) => {
      problem.value = response.data.problem;
    })
    .catch(() => {
      notifyNegative("Houve um erro ao carregar dados do problema");
    });
}

async function getSolution() {
  await apolloClient
    .query({
      query: GetSolution,
      variables: {
        solutionId: Number(props.solutionId),
      },
    })
    .then((response) => {
      codeSolution.value = response.data.solution;
    })
    .catch(() => {
      notifyNegative("Houve um erro ao carregar dados da solução");
    });
}

async function getRanking() {
  await apolloClient
    .query({
      query: GetRankingByProblem,
      variables: {
        problemId: Number(props.problemId),
      },
    })
    .then((response) => {
      ranking.value = response.data.ranking;
    })
    .catch(() => {
      notifyNegative("Houve um erro ao carregar dados do ranking");
    });
}

watch(
  () => currentRouteStep.value,
  async (step) => {
    if (step === ROUTES.solucao && props.solutionId) {
      await getSolution();
      await getRanking();
      return;
    }

    getProblem();
  }
);

onMounted(() => {
  if (currentRouteStep.value === ROUTES.solucao && props.solutionId) {
    getSolution();
    getRanking();
    return;
  }

  getProblem();
});
</script>

<template>
  <div class="q-pa-md">
    <q-slide-transition>
      <DevelopmentSpace
        v-if="isDesenvolvimento"
        :problem="problem"
        :is-loading-analysis="isLoadingAnalysis"
        @submit="submit"
      />
    </q-slide-transition>

    <div v-if="showAlertCard" class="flex q-mb-md">
      <AlertCard
        class="col"
        :type="codeFeedback?.type"
        :text="codeFeedback?.text"
        :title="codeFeedback?.title"
        :icon="codeFeedback?.icon"
      />
    </div>

    <q-slide-transition>
      <CodeAnalysis
        v-if="isSolucao"
        :solution="codeSolution"
        :ranking="ranking"
        :problem-id="problemId"
      />
    </q-slide-transition>
  </div>
</template>

<style scoped>
.editor-container {
  height: 300px;
  border: 2px solid #e0e0e0;
}

.svg-container svg {
  width: 100%;
  height: auto;
  max-width: 100%;
  display: block;
}
</style>
