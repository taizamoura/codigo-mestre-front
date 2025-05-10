<script setup>
import { ref, onMounted } from "vue";
import { map } from "lodash-es";

import { apolloClient } from "../../../../gql/client";
import { Problems } from "../../graphql/queries.gql";
import { i18n } from "../../../../boot/i18n";
import ProblemsTable from "./components/ProblemsTable.vue";
import CreateProblemDialog from "./components/CreateProblemDialog.vue";

const { t } = i18n.global;
const problems = ref([]);

function parseProblems(problems) {
  return map(problems, (problem) => {
    return {
      id: problem.id,
      title: problem.title,
      category: t(`dojo.levels.${[problem.category]}`),
      solutions: problem.solutions,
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
    .catch((error) => {
      console.error("Error fetching languages:", error);
    });
}

onMounted(() => {
  loadProblems();
});
</script>

<template>
  <div class="q-pa-md">
    <div class="row justify-start">
      <CreateProblemDialog />
    </div>
    <div>
      <ProblemsTable :items="problems"/>
    </div>
  </div>
</template>
