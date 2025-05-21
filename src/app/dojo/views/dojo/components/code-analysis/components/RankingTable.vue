<script setup>
import { computed } from "vue";
import { i18n } from "../../../../../../../boot/i18n";

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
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
    name: "average",
    field: (row) => row.average.toFixed(2).replace(".", ","),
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

function medalEmoji(rank) {
  if (rank === 1) return "🥇";
  if (rank === 2) return "🥈";
  if (rank === 3) return "🥉";
  return "";
}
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
</template>
