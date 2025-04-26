<script setup>
const props = defineProps({
  to: {
      type: [Object, String],
      required: true,
    },
    exact: {
      type: Boolean,
      required: false,
      default: true,
    },
    label: {
      type: String,
      required: true,
    },
    icon: {
      type: String,
      required: false,
      default: undefined,
    },
    iconColor: {
      type: String,
      required: false,
      default: 'white',
    },
    caption: {
      type: String,
      required: false,
      default: undefined,
    },
    isDense: {
      type: Boolean,
      default: false,
    },
})
</script>

<template>
  <q-item :dense="props.isDense" active-class="active-class" to v-ripple v-bind="{ to: props.to, exact }" clickable>
    <q-item-section avatar>
      <q-icon :color="props.iconColor" :name="props.icon" />
    </q-item-section>
    <q-item-section>
      <q-item-label>{{ props.label }}</q-item-label>
      <q-item-label v-if="props.caption" caption lines="1">
        {{ props.caption }}
      </q-item-label>
    </q-item-section>
  </q-item>
</template>

<style scoped>
.active-class {
  background-color: rgba(255, 255, 255, 0.15);
  border-left: 4px solid #FFF;
  font-weight: bold;
}
</style>