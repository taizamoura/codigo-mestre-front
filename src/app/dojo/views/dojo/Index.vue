<script setup>
import { ref, onMounted, computed } from "vue";

import { apolloClient } from "../../../../gql/client";
import { GetProblem } from "../../graphql/queries.gql";
import { AnalyzeProblem } from "../../graphql/mutations.gql";
// import { notifyNegative } from "src/helpers/notify";
import AlertCard from "../../../../components/AlertCard.vue";
import { SUCCESS_CODE } from "../../lib";
import DevelopmentSpace from "./components/development-space/Index.vue";
import CodeAnalysis from "./components/code-analysis/Index.vue";

const props = defineProps({
  problemId: {
    type: String,
    required: true,
  },
});

const problem = ref(null);
const isLoadingAnalysis = ref(false);
const codeAnalysis = ref(null);
const codeSolution = ref(null);

const codeFeedback = computed(() => {
  if (codeAnalysis.value) {
    const { code, status, message } = codeAnalysis.value;

    const common = {
      title: status,
      text: message,
    };

    if (code === SUCCESS_CODE) {
      return {
        type: "positive",
        icon: "mdi-check-circle-outline",
        ...common,
      };
    }
    return {
      type: "negative",
      icon: "mdi-close-circle-outline",
      ...common,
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
      codeSolution.value = result.solution;
    })
    .catch(() => {
      // notifyNegative(t('dojo.errorSubmission'));
      // console.log({ err });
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
      // notifyNegative(t('dojo.errorGetProblems'));
    });
}

onMounted(() => {
  getProblem();
});
</script>

<template>
  <div class="q-pa-md">
    <q-slide-transition>
      <DevelopmentSpace
        v-if="codeAnalysis?.code !== SUCCESS_CODE"
        :problem="problem"
        :is-loading-analysis="isLoadingAnalysis"
        @submit="submit"
      />
    </q-slide-transition>

    <div v-if="codeFeedback" class="flex q-mb-md">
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
        v-if="codeAnalysis?.code === SUCCESS_CODE"
        :solution="codeSolution"
      />
    </q-slide-transition>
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
