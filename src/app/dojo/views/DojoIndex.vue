<script setup>
import { ref, onMounted, computed } from "vue";
import MonacoEditor from "monaco-editor-vue3";

import { apolloClient } from "../../../gql/client";
import { GetProblem } from "../graphql/queries.gql";
import { AnalyzeProblem } from "../graphql/mutations.gql";
import SelectLanguages from "../components/SelectLanguages.vue";
// import { notifyNegative } from "src/helpers/notify";
// import { i18n } from '../../../boot/i18n';
import AlertCard from "../../../components/AlertCard.vue";
import { SUCCESS_CODE } from "../lib";

const props = defineProps({
  problemId: {
    type: String,
    required: true,
  },
});

// const { t } = i18n.global;
const language = ref(null);
const problem = ref(null);
const isLoadingAnalysis = ref(false);
const codigo = ref(null);
const codeAnalysis = ref(null);

const codeFeedback = computed(() => {
  if (codeAnalysis.value) {
    const { code, status, message } = codeAnalysis.value;

    const common = {
      title: status,
      text: message,
    };

    console.log(code, SUCCESS_CODE);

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

async function submit() {
  isLoadingAnalysis.value = true;
  codeAnalysis.value = null;
  apolloClient
    .mutate({
      mutation: AnalyzeProblem,
      variables: {
        input: {
          problemId: props.problemId,
          languageId: language.value,
          code: codigo.value,
        },
      },
    })
    .then((response) => {
      const result = response.data.analysis;
      codeAnalysis.value = result.response;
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
  <div class="background fit q-pa-md">
    <div class="flex text-center q-gutter-md">
      <q-card class="col border" flat bordered>
        <q-card-section>
          <div class="text-h6">{{ problem?.title }}</div>
          <div class="text-subtitle-1">
            {{ $t(`dojo.levels.${[problem?.category]}`) }}
          </div>
        </q-card-section>

        <q-separator inset />

        <q-card-section>
          {{ problem?.description }}

          <div class="row text-black text-bold justify-around">
            <span class="text-uppercase"> {{ $t("dojo.inputExample") }}</span>
            <span class="text-uppercase"> {{ $t("dojo.outputExample") }}</span>
          </div>

          <div class="row text-black justify-around">
            <span class="uppercase"> {{ problem?.inputExample }}</span>
            <span class="uppercase"> {{ problem?.outputExample }}</span>
          </div>
        </q-card-section>
      </q-card>
      <q-card flat class="col border">
        <q-form @submit="submit">
          <div class="row q-ml-lg q-my-sm">
            <SelectLanguages
              v-model="language"
              class="col-5"
              lazy-rules
              :rules="[(val) => val !== null || $t('dojo.pleaseSelectLanguage')]"
            />
          </div>
          <div class="editor-container">
            <MonacoEditor
              :value="codigo"
              language="c"
              :options="{
                automaticLayout: true,
              }"
              @change="(value) => (codigo = value)"
            />
          </div>

          <q-linear-progress v-if="isLoadingAnalysis" query color="cyan" />

          <div class="flex justify-end">
            <q-btn
              class="q-ma-sm"
              :label="$t('dojo.send')"
              color="primary"
              :loading="isLoadingAnalysis"
              type="submit"
            />
          </div>
        </q-form>
      </q-card>
    </div>

    <div v-if="codeFeedback" class="flex q-py-md">
      <AlertCard
        class="col"
        :type="codeFeedback?.type"
        :text="codeFeedback?.text"
        :title="codeFeedback?.title"
        :icon="codeFeedback?.icon"
      />
    </div>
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

.background {
  background-color: #fff8f5;
}
</style>
