<script setup>
import { ref, onMounted, computed, watch } from "vue";
import MonacoEditor from "monaco-editor-vue3";

import { apolloClient } from "../../../gql/client";
import { GetProblem } from "../graphql/queries.gql";
import { AnalyzeProblem } from "../graphql/mutations.gql";
import SelectLanguages from "../components/SelectLanguages.vue";
// import { notifyNegative } from "src/helpers/notify";
import { i18n } from "../../../boot/i18n";
import AlertCard from "../../../components/AlertCard.vue";
import { SUCCESS_CODE } from "../lib";

const props = defineProps({
  problemId: {
    type: String,
    required: true,
  },
});

const { t } = i18n.global;
const language = ref(null);
const problem = ref(null);
const isLoadingAnalysis = ref(false);
const codigo = ref(null);
const codeAnalysis = ref(null);
const codeSolution = ref(null);
const columns = [
  {
    name: "id",
    label: "#",
    align: "left",
    sortable: false,
  },
  {
    name: "name",
    label: t("dojo.name"),
    align: "left",
    sortable: false,
  },
  {
    name: "score",
    label: t("dojo.score"),
    align: "left",
    sortable: false,
  },
];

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
          languageId: language.value.id,
          code: codigo.value,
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

watch(
  () => language.value,
  (newValue) => {
    if (newValue) {
      console.log({ newValue });
      codigo.value = newValue.template;
    }
  },
  { deep: true }
);

onMounted(() => {
  getProblem();
});
</script>

<template>
  <div class="q-pa-md">
    <q-slide-transition>
      <div
        v-if="codeAnalysis?.code !== SUCCESS_CODE"
        class="flex text-center q-gutter-md q-mb-md"
      >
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
                :rules="[
                  (val) => val !== null || $t('dojo.pleaseSelectLanguage'),
                ]"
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
      <div v-if="codeAnalysis?.code === SUCCESS_CODE">
        <q-card class="flex col border" flat bordered>
          <div class="svg-container" v-html="codeSolution?.graphSVG"></div>
        </q-card>

        <div class="row q-mt-md">
          <q-card class="col-5 flex column border q-pa-md" flat bordered>
            <div>
              <span class="text-bold text-subtitle-1"
                >{{ $t("dojo.usefulLines") }}:
              </span>
              {{ codeSolution?.lines }}
            </div>
            <q-separator />
            <div>
              <span class="text-bold text-subtitle-1"
                >{{ $t("dojo.logicalConnectives") }}:
              </span>
              {{ codeSolution?.connectives }}
            </div>
            <q-separator />
            <div>
              <span class="text-bold text-subtitle-1"
                >{{ $t("dojo.declaredVariables") }}:
              </span>
              {{ codeSolution?.variables }}
            </div>
            <q-separator />
            <div>
              <span class="text-bold text-subtitle-1"
                >{{ $t("dojo.jumpCommands") }}:
              </span>
              {{ codeSolution?.jumpCommands }}
            </div>
            <q-separator />
            <div>
              <span class="text-bold text-subtitle-1"
                >{{ $t("dojo.executionTimeSeconds") }}:
              </span>
              {{ codeSolution?.time }}
            </div>
            <q-separator />
            <div>
              <span class="text-bold text-subtitle-1"
                >{{ $t("dojo.graphEdges") }}:
              </span>
              {{ codeSolution?.edges }}
            </div>
            <q-separator />
            <div>
              <span class="text-bold text-subtitle-1"
                >{{ $t("dojo.graphVertices") }}:
              </span>
              {{ codeSolution?.nodes }}
            </div>
            <q-separator />
            <div>
              <span class="text-bold text-subtitle-1"
                >{{ $t("dojo.ciclomaticComplexity") }}:
              </span>
              {{ codeSolution?.ciclomaticComplexity }}
            </div>

            <q-card class="text-bold text-h6 text-primary">
              <span>{{ $t("dojo.totalScore") }}:</span> <span>10</span>
            </q-card>
          </q-card>

          <q-card class="col-7 border" flat bordered>
            <q-table
              flat
              bordered
              :rows="[]"
              title="Ranking"
              :columns="columns"
              row-key="title"
              color="amber"
              table-class="cursor-pointer"
            />
          </q-card>
        </div>
      </div>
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
