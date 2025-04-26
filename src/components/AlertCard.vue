<script setup>
import { computed } from 'vue';

const props = defineProps({
  icon: {
    type: String,
    default: null,
  },
  title: {
    type: String,
    default: null,
  },
  type: {
    type: String,
    required: true,
    validator: (value) => {
      return ["positive", "negative", "warning"].includes(value);
    },
  },
  text: {
    type: String,
    default: null,
  },
});

const cardStyle = computed(() => {
  return {
    positive: "card-positive",
    negative: "card-negative",
    warning: "card-warning",
  }[props.type];
});
</script>

<template>
  <q-card :class="cardStyle" flat>
    <q-card-section>
      <q-icon v-if="props.icon" :name="props.icon" size="2em" class="q-mb-md" />
      <span v-if="props.title" class="q-mx-md">
        {{ props.title }}
      </span>
      <span class="q-mx-md">
        {{ props.text }}
      </span>
    </q-card-section>
  </q-card>
</template>

<style scoped>
.card-negative {
  border: #cf0000 solid 1px;
  color: #cf0000;
}

.card-positive {
  border: #01ac01 solid 1px;
  color: #01ac01;
}

.card-warning {
  border: var(--q-warning) solid 1px;
  color: var(--q-warning);
}
</style>