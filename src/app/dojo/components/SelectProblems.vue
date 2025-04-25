<script setup>
import { ref } from "vue";

const props = defineProps({
  value: {
    type: String,
    default: null,
  },
  items: {
    type: Array,
    default: () => [],
  },
});

const options = ref([...props.items]);

function filterFn(val, update) {
  if (val === "") {
    update(() => {
      options.value = props.items;
    });
    return;
  }

  update(() => {
    const needle = val.toLowerCase();
    options.value = props.items.value.filter(
      (v) => v.label.toLowerCase().indexOf(needle) > -1
    );
  });
}

</script>

<template>
  <q-select
    :model-value="props.value"
    v-bind="$attrs"
    :label="$t('dojo.challenges')"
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
