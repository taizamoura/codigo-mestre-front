<script setup>
import { i18n } from "../../../../../boot/i18n";
import { useRouter } from "vue-router";

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
});

const router = useRouter();
const { t } = i18n.global;

const columns = [
  {
    name: "id",
    label: "#",
    align: "left",
    field: "id",
    sortable: true,
  },
  {
    name: "title",
    label: t("dojo.problems.name"),
    align: "left",
    field: "title",
    sortable: true,
  },
  {
    name: "category",
    label: t("dojo.problems.level"),
    align: "left",
    field: "category",
    sortable: true,
  },
  {
    name: "solutions",
    label: t("dojo.problems.solutions"),
    align: "right",
    field: "totalSolutions",
    sortable: true,
  },
  {
    name: "solved",
    align: "right",
  },
];

function toDesenv(problem) {
  if (problem.solved) {
    return router.push({
      name: "dojo",
      params: {
        step: "solucao",
        problemId: problem.id,
        solutionId: problem.solution.id,
      },
    });
  }
  router.push({
    name: "dojo",
    params: { step: "desenvolvimento", problemId: problem.id },
  });
}
</script>

<template>
  <q-table
    flat
    bordered
    :title="$t('dojo.problems.title')"
    :rows="props.items"
    :columns="columns"
    row-key="title"
    color="primary"
    table-class="cursor-pointer"
    hide-pagination
    :pagination="{ rowsPerPage: -1 }"
  >
    <template v-slot:body="props">
      <q-tr :props="props" @click="toDesenv(props.row)">
        <q-td key="id" :props="props">{{ props.row.id }}</q-td>
        <q-td key="title" :props="props">{{ props.row.title }}</q-td>
        <q-td key="category" :props="props">{{ props.row.category }}</q-td>
        <q-td key="solutions" :props="props">{{
          props.row.totalSolutions
        }}</q-td>
        <q-td key="solved" :props="props">
          <q-icon
            v-if="props.row.solved"
            name="mdi-check-circle"
            size="2rem"
            color="positive"
          >
            <q-tooltip> Resolvido </q-tooltip>
          </q-icon>
        </q-td>
      </q-tr>
    </template>
  </q-table>
</template>
