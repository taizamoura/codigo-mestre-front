<script setup>
import { ref, onMounted, computed } from "vue";
import MonacoEditor from "monaco-editor-vue3";
import { map } from "lodash-es";

import { apolloClient } from "../../../gql/client";
import { Problems } from "../graphql/queries.gql";
import { AnalyzeProblem } from "../graphql/mutations.gql";
import SelectLanguages from "../components/SelectLanguages.vue";
import SelectProblems from "../components/SelectProblems.vue";
import { notifyPositive, notifyNegative } from "src/helpers/notify";
import { i18n } from '../../../boot/i18n';

const language = ref(null);
const challenge = ref(null);
const problemsOptions = ref([]);
const problems = ref([]);
const { t } = i18n.global;

const codigo = ref(null);

async function submit() {
  apolloClient
    .mutate({
      mutation: AnalyzeProblem,
      variables: {
        input: {
          problemId: challenge.value,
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
    });
}

async function loadProblems() {
  apolloClient
    .query({
      query: Problems,
    })
    .then((response) => {
      problemsOptions.value = map(response.data.problems, (item) => ({
        label: item.title,
        value: item.id,
      }));
      problems.value = response.data.problems;
    })
    .catch((error) => {
      console.error("Error fetching languages:", error);
    });
}

const selectedProblem = computed(() => {
  return problems.value.find((problem) => problem.id === challenge.value);
});

const showDevTools = computed(() => {
  return language.value && challenge.value;
});

onMounted(() => {
  loadProblems();
});
</script>

<template>
  <div class="q-ma-md">
    <div class="flex q-mb-sm q-gutter-md">
      <SelectProblems
        v-model="challenge"
        class="col"
        :items="problemsOptions"
      />
      <SelectLanguages v-model="language" class="col" />
    </div>

    <div v-if="showDevTools">
      <div class="flex text-center q-gutter-md">
        <q-card class="col border" flat bordered>
          <q-card-section>
            <div class="text-h6">{{ selectedProblem.title }}</div>
            <div class="text-subtitle-1">
              {{ $t(`dojo.levels.${[selectedProblem.category]}`) }}
            </div>
          </q-card-section>

          <q-separator inset />

          <q-card-section>
            {{ selectedProblem.description }}

            <div class="row text-black text-bold justify-around">
              <span class="text-uppercase"> {{ $t("dojo.inputExample") }}</span>
              <span class="text-uppercase">
                {{ $t("dojo.outputExample") }}</span
              >
            </div>

            <div class="row text-black justify-around">
              <span class="uppercase"> {{ selectedProblem.inputExample }}</span>
              <span class="uppercase">
                {{ selectedProblem.outputExample }}</span
              >
            </div>
          </q-card-section>
        </q-card>

        <div class="col editor-container border">
          <MonacoEditor
            :value="codigo"
            language="c"
            :options="{
              automaticLayout: true,
            }"
            @change="value => codigo = value"
          />
        </div>
      </div>

      <div class="flex justify-end">
        <q-btn
          class="q-mt-md"
          :label="$t('dojo.send')"
          color="primary"
          @click="submit"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.editor-container {
  height: 300px;
  border: 2px solid #ccc;
}

.border {
  border: 2px solid #4e0808;
}
</style>
