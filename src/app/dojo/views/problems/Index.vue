<script setup>
import { ref, onMounted, computed } from "vue";
import { map, isNil } from "lodash-es";

import { apolloClient } from "../../../../gql/client";
import { Problems } from "../../graphql/queries.gql";
import { i18n } from "../../../../boot/i18n";
import ProblemsTable from "./components/ProblemsTable.vue";
import CreateProblemDialog from "./components/CreateProblemDialog.vue";
import { CreateProblem } from "../../graphql/mutations.gql";
import { notifyPositive, notifyNegative } from "src/helpers/notify";
import { useAuthState } from "src/states/auth";

const store = useAuthState();

const isAdmin = computed(() => {
  return store.user?.admin;
});

const { t } = i18n.global;
const problems = ref([]);
const isLoadingCreateProblem = ref(false);

function parseProblems(problems) {
  return map(problems, (problem) => {
    return {
      id: problem.id,
      title: problem.title,
      category: t(`dojo.levels.${[problem.category]}`),
      solution: problem.solution,
      totalSolutions: problem.totalSolutions,
      solved: !isNil(problem?.solution?.id),
    };
  });
}

async function loadProblems() {
  apolloClient
    .query({
      query: Problems,
    })
    .then((response) => {
      problems.value = parseProblems(response.data.problems);
    })
    .catch(() => {
      notifyNegative("Houve um erro carregar os problemas");
    });
}

function submit(form) {
  isLoadingCreateProblem.value = true;
  apolloClient
    .mutate({
      mutation: CreateProblem,
      variables: {
        input: form,
      },
    })
    .catch(() => {
      notifyNegative("Houve um erro ao criar o problema");
    })
    .then(() => {
      loadProblems();
      notifyPositive("Problema criado com sucesso!");
    })
    .finally(() => {
      isLoadingCreateProblem.value = false;
    });
}

onMounted(() => {
  loadProblems();
});
</script>

<template>
  <div class="q-pa-md">
    <div class="row justify-start q-gutter-sm">
      <CreateProblemDialog
        v-if="isAdmin"
        @submit="submit"
        :is-loading-create-problem="isLoadingCreateProblem"
      />
      <q-btn
        class="q-mb-md"
        color="primary"
        @click="loadProblems"
        icon="mdi-refresh"
        dense
      />
    </div>
    <div>
      <ProblemsTable :items="problems" />
    </div>
  </div>
</template>
