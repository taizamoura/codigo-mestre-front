<script setup>
import { i18n } from "../../../../../boot/i18n";
import { useRouter } from "vue-router";

const props = defineProps({
  items: {
    type: String,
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
    field: (row) => row.id,
    sortable: true,
  },
  {
    name: "title",
    label: t("dojo.problems.name"),
    align: "left",
    field: (row) => row.title,
    sortable: true,
  },
  {
    name: "category",
    label: t("dojo.problems.level"),
    align: "left",
    field: (row) => row.category,
    sortable: true,
  },
  {
    name: "solutions",
    label: t("dojo.problems.solutions"),
    align: "left",
    field: (row) => row.solutions,
    sortable: true,
  },
];

function toDesenv(problem) {
  router.push({
    name: "dojo",
    params: { step: 'desenvolvimento', problemId: problem.id },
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
    @row-click="(_, row) => toDesenv(row)"
  />
</template>
