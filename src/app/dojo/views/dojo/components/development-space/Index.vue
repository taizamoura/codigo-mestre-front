<script setup>
import ProblemCard from "./ProblemCard.vue";
import DevelopmentEditor from "./DevelopmentEditor.vue";

const props = defineProps({
  problem: {
    type: Object,
    default: () => ({}),
  },
  isLoadingAnalysis: {
    type: Boolean,
    default: false,
  }
});

const emit = defineEmits(["submit"]);

async function submit({ language, code }) {
  emit("submit", { language, code });
}

</script>

<template>
  <div class="flex text-center q-gutter-md q-mb-md">
    <ProblemCard :problem="problem" />
    <DevelopmentEditor
      :isLoadingAnalysis="props.isLoadingAnalysis"
      @submit="submit"
    />
  </div>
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

.svg-container svg {
  height: auto;
  max-width: 200px !important;
  /* display: block; */
}
</style>
