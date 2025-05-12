<script setup>
const props = defineProps({
  solution: {
    type: Object,
    default: () => ({}),
  },
});
</script>

<template>
    <q-card class="col-5 flex column border q-pa-md" flat bordered>
      <div>
        <span class="text-bold text-subtitle-1"
          >{{ $t("dojo.usefulLines") }}:
        </span>
        {{ props.solution?.lines }}
      </div>
      <q-separator />
      <div>
        <span class="text-bold text-subtitle-1"
          >{{ $t("dojo.variables") }}:
        </span>
        {{ props.solution?.variables }}
      </div>
      <q-separator />
      <div>
        <span class="text-bold text-subtitle-1"
          >{{ $t("dojo.diversions") }}:
        </span>
        {{ props.solution?.diversions }}
      </div>
      <q-separator />
      <div>
        <span class="text-bold text-subtitle-1"
          >{{ $t("dojo.logicalConnectives") }}:
        </span>
        {{ props.solution?.logicalConnectives }}
      </div>
      <q-separator />
      <div>
        <span class="text-bold text-subtitle-1"
          >{{ $t("dojo.comparatives") }}:
        </span>
        {{ props.solution?.comparatives }}
      </div>
      <q-separator />
      <div>
        <span class="text-bold text-subtitle-1"
          >{{ $t("dojo.executionTimeSeconds") }}:
        </span>
        {{ props.solution?.time }}
      </div>
      <q-separator />

      <q-card class="text-bold text-h6 text-primary">
        <span>{{ $t("dojo.totalScore") }}:</span> <span>10</span>
      </q-card>
    </q-card>
</template>