<script setup>
import { onMounted, ref } from "vue";

import { useAuthState } from "src/states/auth";
import { i18n } from "../../../boot/i18n";
import { GetRanking } from "../graphql/queries.gql";
import { apolloClient } from "src/gql/client";
import { notifyNegative } from "src/helpers/notify";

const { t } = i18n.global;
const store = useAuthState();
const firstName = store.user.nome.split(" ")[0];
const ranking = ref([]);
const columns = [
  {
    name: "id",
    label: "#",
    align: "left",
    field: 'rank',
    sortable: false,
  },
  {
    name: "name",
    label: t("dojo.name"),
    align: "left",
    field: (row) => row.user?.name,
    sortable: false,
  },
  {
    name: "solutions",
    label: t("dojo.score"),
    align: "left",
    field: (row) => row.score,
    sortable: false,
  },
];

async function loadRanking() {
  apolloClient
    .query({
      query: GetRanking,
    })
    .then((response) => {
      ranking.value = response.data.ranking
    })
    .catch(() => {
      notifyNegative("Houve um erro carregar o ranking");
    });
}

onMounted(() => {
  loadRanking();
});

</script>

<template>
  <div class="q-pa-md">
    <div class="row justify-start">
      <span class="text-h3 text-bold text-grey-10">
        {{ $t("login.welcome", { name: firstName }) }}</span
      >
    </div>

    <q-card class="q-mt-md border">
        <q-card-section class="text-center bg-primary text-white q-pa-xs">
          <span class="text-h6">Ranking Global</span>
        </q-card-section>
        
      <q-table
        flat
        rounded
        :rows="ranking"
        :columns="columns"
        row-key="title"
        class="col ranking-table-class"
        table-class="cursor-pointer text-black"
        table-header-class="bg-orange-8 text-white"
        dense 
        hide-pagination
        :pagination="{ rowsPerPage: -1 }"
      />
    </q-card>
  </div>
</template>

<style scoped>
.ranking-table-class {
  max-height: 300px;
  /* overflow-y: scroll; */
}
</style>