<script setup>
import { ref, onMounted } from "vue";
import { map } from "lodash-es";

import { apolloClient } from "../../../gql/client";
import { Problems } from "../graphql/queries.gql";
// import SelectLanguages from "../components/SelectLanguages.vue";
// import SelectProblems from "../components/SelectProblems.vue";
import { i18n } from '../../../boot/i18n';
import{ useRouter } from 'vue-router';

const router = useRouter()
const { t } = i18n.global;
const problems = ref([]);
const columns = [
{
    name: "id",
    label: "#",
    align: "left",
    field: (row) => row.id,
    sortable: true,
  },
  {
    name: "title",
    label: t('dojo.problems.name'),
    align: "left",
    field: (row) => row.title,
    sortable: true,
  },
  {
    name: "category",
    label: t('dojo.problems.level'),
    align: "left",
    field: (row) => row.category,
    sortable: true,
  },
  {
    name: "solutions",
    label: t('dojo.problems.solutions'),
    align: "left",
    field: (row) => row.solutions,
    sortable: true,
  },
];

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

function toDesenv(problem) {
  router.push({ name: 'dojo-desenvolvimento', params: { problemId: problem.id } })
}

onMounted(() => {
  loadProblems();
});
</script>

<template>
 <div>
  <div class="q-pa-md">
    <q-table
      flat bordered
      :title="$t('dojo.problems.title')"
      :rows="problems"
      :columns="columns"
      row-key="title"
      color="amber"
      table-class="cursor-pointer"
      @row-click="(_, row) => toDesenv(row)" 
    />
  </div>
 </div>
</template>