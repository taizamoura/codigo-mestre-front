<script setup>
import { computed, onMounted, ref } from "vue";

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
    field: "rank",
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
    field: (row) => row.score.toFixed(2).replace(".", ","),
    sortable: false,
  },
];

async function loadRanking() {
  apolloClient
    .query({
      query: GetRanking,
    })
    .then((response) => {
      ranking.value = response.data.ranking;
    })
    .catch(() => {
      notifyNegative("Houve um erro carregar o ranking");
    });
}

const messageBemVindo = computed(() => {
  if (store.user.sex === "M") {
    return `Bem-vindo, ${firstName}!`;
  }
  return `Bem-vinda, ${firstName}!`;
});

function medalEmoji(rank) {
  if (rank === 1) return "🥇";
  if (rank === 2) return "🥈";
  if (rank === 3) return "🥉";
  return "";
}

onMounted(() => {
  loadRanking();
});
</script>

<template>
  <div class="q-pa-md">
    <div class="row justify-start">
      <span class="text-h3 text-bold text-grey-10">
        🥋 {{ messageBemVindo }}</span
      >
      <div class="q-pa-sm text-subtitle1">
        <p>
          É no
          <span class="text-bold"
            ><q-icon name="mdi-sword-cross" color="black" /> Dojo</span
          >, o campo de treinamento onde os aspirantes a mestres do código
          forjam suas habilidades com disciplina, estratégia e raciocínio
          lógico.
          <!-- Aqui, cada algoritmo é um combate — e cada decisão, um
          movimento que pode levar à vitória ou à derrota.  -->

          No <span class="text-bold">Código Mestre</span>, seu desafio é
          resolver problemas algorítmicos e buscar soluções cada vez mais
          eficientes. Mas atenção:
          <span class="text-bold">não basta apenas funcionar</span>. Os
          verdadeiros mestres otimizam, refinam e dominam a arte de escrever
          <span class="text-bold">código enxuto, lógico e performático.</span>
        </p>
      </div>
    </div>
    <div class="row q-gutter-md">
      <q-card class="q-mt-md q-pa-md col">
        <p>
          <span class="text-bold text-subtitle2">🔍 Como funciona?</span>
          Após escolher um desafio no Dojo, desenvolva uma solução. Ao envia-lá
          ela será automaticamente validada por noso sistema. Se passar nos
          testes será então avaliada com base em 8 métricas de eficiência de
          código. Conheça cada uma delas:
        </p>

        <div class="row">
          <div class="col-6 text-left">
            <p>
              <q-icon
                name="mdi-graph-outline"
                color="black"
                size="1.8rem"
              /><span class="text-bold">Complexidade ciclomática</span>: Mede o
              número de caminhos independentes possíveis no seu código. Quanto
              menor, mais simples e direto é o fluxo de execução. Menos
              complexidade = mais controle.
            </p>
          </div>

          <div class="col-6 text-left">
            <p>
              <q-icon name="mdi-call-split" color="black" size="1.8rem" /><span
                class="text-bold"
                >Comandos de desvios</span
              >: Mede o número de caminhos independentes possíveis no seu
              código. Quanto menor, mais simples e direto é o fluxo de execução.
              Menos complexidade = mais controle.
            </p>
          </div>

          <div class="col-6 text-left">
            <p>
              <q-icon name="mdi-call-split" color="black" size="1.8rem" /><span
                class="text-bold"
                >Comandos de desvios</span
              >: Quantos if, else, switch, while, for, break ou continue existem
              no seu código? Cada desvio é uma bifurcação no fluxo. Use-os com
              sabedoria.
            </p>
          </div>

          <div class="col-6 text-left">
            <p>
              <q-icon name="mdi-call-split" color="black" size="1.8rem" /><span
                class="text-bold"
                >Comandos de desvios</span
              >: Mede o número de caminhos independentes possíveis no seu
              código. Quanto menor, mais simples e direto é o fluxo de execução.
              Menos complexidade = mais controle.
            </p>
          </div>
        </div>
      </q-card>

      <q-card class="q-mt-md border col-4">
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
        >
          <template v-slot:body="props">
            <q-tr :props="props">
              <template v-for="col in props.cols" :key="col.name">
                <q-td :props="props">
                  <span v-if="col.field === 'rank'">
                    <div v-if="Number(col.value) < 4" class="row items-center">
                      {{ col.value }} <span>{{ medalEmoji(col.value) }}</span>
                    </div>

                    <span v-else>
                      {{ col.value }}
                    </span>
                  </span>

                  <span v-else>
                    {{ col.value }}
                  </span>
                </q-td>
              </template>
            </q-tr>
          </template>
        </q-table>
      </q-card>
    </div>
  </div>
</template>

<style scoped>
.ranking-table-class {
  max-height: 300px;
  /* overflow-y: scroll; */
}
</style>
