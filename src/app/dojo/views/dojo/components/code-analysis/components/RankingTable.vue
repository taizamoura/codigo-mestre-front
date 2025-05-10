<script setup>
import { i18n } from "../../../../../../../boot/i18n";

const props = defineProps({
  items: {
    type: Array,
    default: () => ([]),
  },
});

const { t } = i18n.global;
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
  {
    name: "view",
    align: "center",
    sortable: false,
  },
];
</script>

<template>
  <q-table
    flat
    bordered
    :rows="props.items"
    title="Ranking"
    :columns="columns"
    row-key="title"
    color="amber"
    table-class="cursor-pointer"
  />
</template>
