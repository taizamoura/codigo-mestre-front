<script setup>
const props = defineProps({
  problem: {
    type: Object,
    default: () => ({}),
  },
});
</script>

<template>
  <q-card class="col border" flat bordered>
    <q-card-section>
      <div class="text-h6">{{ props.problem?.title }}</div>
      <div class="text-subtitle-1">
        {{ $t(`dojo.levels.${[props.problem?.category]}`) }}
      </div>
    </q-card-section>

    <q-separator inset />

    <q-card-section>
      {{ props.problem?.description }}

      <div class="row text-black text-bold justify-around">
        <span class="text-uppercase"> {{ $t("dojo.inputExample") }}</span>
        <span class="text-uppercase"> {{ $t("dojo.outputExample") }}</span>
      </div>

      <div class="row text-black justify-around">
        <span class="uppercase"> {{ props.problem?.inputExample }}</span>
        <span class="uppercase"> {{ props.problem?.outputExample }}</span>
      </div>
    </q-card-section>
  </q-card>
</template>

<style scoped>
.border {
  border: 2px solid #b22222;
  border-radius: 8px;
}
</style>
