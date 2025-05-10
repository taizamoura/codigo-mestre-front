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
          >{{ $t("dojo.logicalConnectives") }}:
        </span>
        {{ props.solution?.connectives }}
      </div>
      <q-separator />
      <div>
        <span class="text-bold text-subtitle-1"
          >{{ $t("dojo.declaredVariables") }}:
        </span>
        {{ props.solution?.variables }}
      </div>
      <q-separator />
      <div>
        <span class="text-bold text-subtitle-1"
          >{{ $t("dojo.jumpCommands") }}:
        </span>
        {{ props.solution?.jumpCommands }}
      </div>
      <q-separator />
      <div>
        <span class="text-bold text-subtitle-1"
          >{{ $t("dojo.executionTimeSeconds") }}:
        </span>
        {{ props.solution?.time }}
      </div>
      <q-separator />
      <div>
        <span class="text-bold text-subtitle-1"
          >{{ $t("dojo.graphEdges") }}:
        </span>
        {{ props.solution?.edges }}
      </div>
      <q-separator />
      <div>
        <span class="text-bold text-subtitle-1"
          >{{ $t("dojo.graphVertices") }}:
        </span>
        {{ props.solution?.nodes }}
      </div>
      <q-separator />
      <div>
        <span class="text-bold text-subtitle-1"
          >{{ $t("dojo.ciclomaticComplexity") }}:
        </span>
        {{ props.solution?.ciclomaticComplexity }}
      </div>

      <q-card class="text-bold text-h6 text-primary">
        <span>{{ $t("dojo.totalScore") }}:</span> <span>10</span>
      </q-card>
    </q-card>
</template>