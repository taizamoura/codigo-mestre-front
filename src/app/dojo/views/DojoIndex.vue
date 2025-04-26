<script setup>
import { ref, onMounted } from "vue";
import MonacoEditor from "monaco-editor-vue3";

import { apolloClient } from "../../../gql/client";
import { GetProblem } from "../graphql/queries.gql";
import { AnalyzeProblem } from "../graphql/mutations.gql";
import SelectLanguages from "../components/SelectLanguages.vue";
import { notifyPositive, notifyNegative } from "src/helpers/notify";
import { i18n } from '../../../boot/i18n';
import AlertCard from "../../../components/AlertCard.vue";

const { t } = i18n.global;
const language = ref(null);
const problem = ref(null);
const isLoadingAnalysis = ref(false);
const codigo = ref(null);
const props = defineProps({
  problemId: {
    type: String,
    required: true,
  },
});

async function submit() {
  isLoadingAnalysis.value = true;
  apolloClient
    .mutate({
      mutation: AnalyzeProblem,
      variables: {
        input: {
          problemId: props.problemId,
          languageId: language.value,
          code: codigo.value
        },
      },
    })
    .then((response) => {
     if(response) {
      notifyPositive(t('dojo.submitSuccess'));
     }
    })
    .catch(() => {
      notifyNegative(t('dojo.errorSubmission'));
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
      notifyNegative(t('dojo.errorGetProblems'));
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
              <span class="text-uppercase">
                {{ $t("dojo.outputExample") }}</span
              >
            </div>

            <div class="row text-black justify-around">
              <span class="uppercase"> {{ problem?.inputExample }}</span>
              <span class="uppercase">
                {{ problem?.outputExample }}</span
              >
            </div>
          </q-card-section>
        </q-card>
        <q-card flat class="col border ">
          <div class="row q-ml-lg q-my-sm">
            <SelectLanguages v-model="language" class="col-4" />
          </div>
          <div class="editor-container">
            <MonacoEditor
              :value="codigo"
              language="c"
              :options="{
                automaticLayout: true,
              }"
              @change="value => codigo = value"
            />
            <q-linear-progress v-if="isLoadingAnalysis"  query color="cyan" class="q-mt-sm" />
          </div>
          
          <div class="flex justify-end">
            <q-btn
              class="q-ma-sm"
              :label="$t('dojo.send')"
              color="primary"
              :loading="isLoadingAnalysis"
              @click="submit"
            />
          </div>
        </q-card>
      </div>

      <div class="flex q-py-md">
        <AlertCard class="col" type="warning" :text="'Erro: O código está errado'" />
      </div>
    </div>
</template>

<style scoped>
.editor-container {
  height: 300px;
  border: 2px solid #E0E0E0;
}

.border {
  border: 2px solid #B22222;
  border-radius: 8px;
}

.background {
  background-color: #FFF8F5;
}
</style>
