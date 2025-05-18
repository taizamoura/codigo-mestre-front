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
  },
});

const emit = defineEmits(["submit"]);

async function submit({ language, code }) {
  emit("submit", { language, code });
}
</script>

<template>
  <div class="row text-center q-gutter-md q-mb-md">
    <ProblemCard :problem="problem" class="col-5" />
    <DevelopmentEditor
      :isLoadingAnalysis="props.isLoadingAnalysis"
      :problem="props.problem"
      @submit="submit"
    />
  </div>
</template>
