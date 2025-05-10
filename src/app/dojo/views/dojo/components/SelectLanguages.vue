<script setup>
import { onMounted, ref } from "vue";
import { map } from "lodash-es";

import { apolloClient } from "../../../../../gql/client";
import { Languages } from "../../../graphql/queries.gql";

const props = defineProps({
  value: {
    type: String,
    default: null,
  },
});

const languages = ref([]);
const options = ref([...languages.value]);

async function loadLanguages() {
  apolloClient
    .query({
      query: Languages,
    })
    .then((response) => {
      languages.value = map(response.data.languages, (item) => ({
        label: item.name,
        value: item,
      }));
    })
    .catch((error) => {
      console.error("Error fetching languages:", error);
    });
}

function filterFn(val, update) {
  if (val === "") {
    update(() => {
      options.value = languages.value;
    });
    return;
  }

  update(() => {
    const needle = val.toLowerCase();
    options.value = languages.value.filter(
      (v) => v.label.toLowerCase().indexOf(needle) > -1
    );
  });
}

onMounted(() => {
  loadLanguages();
});
</script>

<template>
  <q-select
    :model-value="props.value"
    v-bind="$attrs"
    :label="$t('dojo.language')"
    :options="options"
    @filter="filterFn"
    outlined
    use-input
    emit-value
    map-options
    dense
    clearable
  >
    <template v-slot:no-option>
      <q-item>
        <q-item-section class="text-grey"> No results </q-item-section>
      </q-item>
    </template>
  </q-select>
</template>

<style scoped>
.editor-container {
  height: 300px;
  border: 1px solid #ccc;
}
</style>
