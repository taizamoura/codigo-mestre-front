<script setup>
import { ref, watch } from "vue";
import MonacoEditor from "monaco-editor-vue3";

import SelectLanguages from "../SelectLanguages.vue";

const props = defineProps({
  isLoadingAnalysis: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(["submit"]);

const language = ref(null);
const codigo = ref(null);

async function submit() {
  emit("submit", { language: language.value, code: codigo.value });
}

watch(
  () => language.value,
  (newValue) => {
    if (newValue) {
      codigo.value = newValue.template;
    }
  },
  { deep: true }
);

</script>

<template>
  <q-card flat class="col border">
    <q-form @submit="submit">
      <div class="row q-ml-lg q-my-sm">
        <SelectLanguages
          v-model="language"
          class="col-5"
          lazy-rules
          :rules="[(val) => val !== null || $t('dojo.pleaseSelectLanguage')]"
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
          class="q-ma-sm"
          :label="$t('dojo.send')"
          color="primary"
          :loading="props.isLoadingAnalysis"
          type="submit"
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
  border: 2px solid #b22222;
  border-radius: 8px;
}
</style>
