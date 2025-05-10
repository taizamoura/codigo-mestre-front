<script setup>
import { useAuthState } from "src/states/auth";
import { i18n } from "../../../boot/i18n";

const { t } = i18n.global;
const store = useAuthState();
const firstName = store.user.nome.split(" ")[0];
const columns = [
  {
    name: "id",
    label: "#",
    align: "left",
    field: (row) => row.id,
    sortable: true,
  },
  {
    name: "name",
    label: t("dojo.name"),
    align: "left",
    field: (row) => row.title,
    sortable: true,
  },
  {
    name: "solutions",
    label: t("dojo.score"),
    align: "left",
    field: (row) => row.solutions,
    sortable: true,
  },
];
</script>

<template>
  <div class="q-pa-md">
    <div class="row justify-start">
      <span class="text-h3 text-bold text-grey-10">
        {{ $t("login.welcome", { name: firstName }) }}</span
      >
    </div>

    <div class="row justify-start q-mt-md">
      <q-table
        flat
        rounded
        :rows="[]"
        title="Ranking"
        :columns="columns"
        row-key="title"
        color="amber"
        table-class="cursor-pointer"
        class="col"
      />
    </div>
  </div>
</template>
