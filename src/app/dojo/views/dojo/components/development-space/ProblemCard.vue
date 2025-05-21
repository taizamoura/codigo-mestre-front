<script setup>
const props = defineProps({
  problem: {
    type: Object,
    default: () => ({}),
  },
});
</script>

<template>
  <q-card class="col" bordered>
    <q-card-section>
      <div class="text-h6">{{ props.problem?.title }}</div>
      <div class="text-subtitle-1">
        {{ $t(`dojo.levels.${[props.problem?.category]}`) }}
      </div>
    </q-card-section>

    <q-separator inset />

    <q-card-section>
      <span style="white-space: pre-line; text-align: left">{{
        props.problem?.description.replace(/\n\n+/g, "\n")
      }}</span>

      <q-markup-table separator="cell" flat bordered class="q-mt-sm" dense>
        <thead>
          <tr>
            <th class="text-uppercase">
              {{ $t("dojo.inputExample") }}
            </th>
            <th class="text-uppercase">
              {{ $t("dojo.outputExample") }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(example, index) in props.problem?.inputOutputExample"
            :key="index"
          >
            <td class="q-pa-none q-ma-none">
              {{ example?.input }}
            </td>
            <td>
              {{ example?.output }}
            </td>
          </tr>
        </tbody>
      </q-markup-table>
    </q-card-section>
  </q-card>
</template>
