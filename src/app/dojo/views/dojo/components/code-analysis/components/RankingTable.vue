<script setup>
import { computed } from "vue";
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
    name: "rank",
    field: "rank",
    label: "#",
    align: "left",
    sortable: false,
  },
  {
    name: "user",
    field: "user",
    label: t("dojo.name"),
    align: "left",
    sortable: false,
  },
  {
    name: "score",
    field: "score",
    label: t("dojo.score"),
    align: "right",
    sortable: false,
  },
];
const parsedItems = computed(() => {
  return props.items.map((item) => {
    return {
      ...item,
      user: item.user.name,
    };
  });
});

</script>

<template>
  <q-table
    flat
    :rows="parsedItems"
    :columns="columns"
    row-key="title"
    color="amber"
    table-class="cursor-pointer text-black"
    table-header-class="bg-orange-8 text-white"
    dense
    hide-pagination
    :pagination="{ rowsPerPage: -1 }"
  />
</template>