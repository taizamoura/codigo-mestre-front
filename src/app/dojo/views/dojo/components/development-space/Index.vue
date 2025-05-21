<script setup>
import ProblemCard from "./ProblemCard.vue";
import DevelopmentEditor from "./DevelopmentEditor.vue";
import { useRouter } from "vue-router";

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
const router = useRouter();
const emit = defineEmits(["submit"]);

async function submit({ language, code }) {
  emit("submit", { language, code });
}
</script>

<template>
  <div>
    <div class="row ">
      <q-btn
        class="q-mb-md"
        color="primary"
        @click="() => {
          router.push({ name: 'problems-list'})
        }"
        icon="mdi-arrow-left"
        dense
        round
      ><q-tooltip>Problemas</q-tooltip></q-btn>
    </div>
    <div class="row text-center q-gutter-md q-mb-md">
      <ProblemCard :problem="problem" class="col-5" />
      <DevelopmentEditor
        :isLoadingAnalysis="props.isLoadingAnalysis"
        :problem="props.problem"
        @submit="submit"
      />
    </div>
  </div>
</template>
