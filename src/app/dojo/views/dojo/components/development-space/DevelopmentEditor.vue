<script setup>
import { onMounted, ref, watch } from "vue";
import MonacoEditor from "monaco-editor-vue3";

const props = defineProps({
  isLoadingAnalysis: {
    type: Boolean,
    default: false,
  },
  problem: {
    type: Object,
    default: () => ({}),
  },
});
const emit = defineEmits(["submit"]);
const languageC = { label: "C (Clang 7.0.1)", value: 75 };

const codigo = ref(`#include <stdio.h>

int main() {
    /* sua lógica */
    return 0;
}`);

async function submit() {
  emit("submit", { language: languageC.value, code: codigo.value });
}

onMounted(() => {
  if (props.problem?.solution?.code) {
    codigo.value = props.problem.solution.code;
  }
});

watch(
  () => props.problem?.solution?.code,
  (newValue) => {
    if (newValue) {
      codigo.value = newValue;
    }
  },
  { deep: true }
);

// watch(
//   () => language.value,
//   (newValue) => {
//     if (newValue) {
//       codigo.value = newValue.template;
//     }
//   },
//   { deep: true }
// );
</script>

<template>
  <q-card class="col">
    <q-form @submit="submit">
      <div class="row q-ml-lg q-my-sm">
        <q-select
          :model-value="languageC"
          :label="$t('dojo.language')"
          outlined
          dense
          :options="[languageC]"
          disable
        />
      </div>
      <div class="editor-container">
        <MonacoEditor
          :value="codigo"
          language="c"
          :options="{
            automaticLayout: true,
          }"
          @change="(value) => (codigo = value)"
        />
      </div>

      <q-linear-progress v-if="isLoadingAnalysis" query color="cyan" />

      <div class="flex justify-end">
        <q-btn
          class="q-ma-sm border"
          color="primary"
          :label="$t('dojo.send')"
          :loading="props.isLoadingAnalysis"
          type="submit"
          icon="mdi-play"
        />
      </div>
    </q-form>
  </q-card>
</template>

<style scoped>
.editor-container {
  height: 300px;
  border: 2px solid #e0e0e0;
}

.border {
  border: 8px;
}
</style>
