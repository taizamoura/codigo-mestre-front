<script setup>
import { ref } from "vue";

import { apolloClient } from "../../../../../gql/client";
import { CreateProblem } from "../../../graphql/mutations.gql";
import { i18n } from "../../../../../boot/i18n";

const { t } = i18n.global;
const createProblem = ref(false);
const isLoadingCreateProblem = ref(false);
const problemForm = ref({
  title: null,
  description: null,
  category: null,
  inputExample: null,
  outputExample: null,
  inputTest: null,
  outputTest: null,
});

function submit() {
  isLoadingCreateProblem.value = true;
  apolloClient
    .mutate({
      mutation: CreateProblem,
      variables: {
        input: createProblem.value,
      },
    })
    .then(() => {
      createProblem.value = false;
    })
    .catch(() => {
      // notifyNegative(t('dojo.errorSubmission'));
      // console.log({ err });
    })
    .finally(() => {
      isLoadingCreateProblem.value = false;
    });
}
</script>

<template>
  <q-dialog v-model="createProblem" full-width>
    <q-card>
      <q-card-section class="row items-center q-py-sm bg-primary text-white">
        <div class="text-h6">{{ $t("problems.add") }}</div>
        <q-space />
        <q-btn icon="close" flat round dense v-close-popup />
      </q-card-section>

      <q-card-section>
        <q-form @submit="submit" class="q-gutter-md">
          <div class="row q-gutter-sm q-my-sm">
            <q-input
              filled
              v-model="problemForm.title"
              :label="$t('problems.title')"
              lazy-rules
              :rules="[
                (val) => (val && val.length > 0) || $t('problems.mandatory'),
              ]"
              dense
              class="col"
            />

            {{ problemForm.category }}
            <q-select
              filled
              v-model="problemForm.category"
              :label="$t('problems.category')"
              lazy-rules
              :rules="[
                (val) => (val && val.length > 0) || $t('problems.mandatory'),
              ]"
              dense
              :options="[
                { label: $t('problems.beginner'), value: 'beginner' },
                {
                  label: $t('problems.intermediate'),
                  value: 'intermediate',
                },
                { label: $t('problems.advanced'), value: 'advanced' },
              ]"
              :option-value="(item) => item.value"
              class="col"
            />
          </div>

          <div class="row q-gutter-sm q-my-sm">
            <q-input
              filled
              type="textarea"
              v-model="problemForm.description"
              :label="$t('problems.description')"
              lazy-rules
              :rules="[
                (val) => (val && val.length > 0) || $t('problems.mandatory'),
              ]"
              dense
              class="col"
            />
          </div>

          <div class="row q-gutter-sm q-my-sm">
            <q-input
              filled
              v-model="problemForm.inputExample"
              :hint="$t('problems.separateBySpace')"
              :label="$t('problems.inputExample')"
              lazy-rules
              :rules="[
                (val) => (val && val.length > 0) || $t('problems.mandatory'),
              ]"
              dense
              class="col"
            />

            <q-input
              filled
              v-model="problemForm.outputExample"
              :hint="$t('problems.separateBySpace')"
              :label="$t('problems.outputExample')"
              lazy-rules
              :rules="[
                (val) => (val && val.length > 0) || $t('problems.mandatory'),
              ]"
              dense
              class="col"
            />
          </div>

          <div class="row q-gutter-sm q-my-sm">
            <q-input
              filled
              v-model="problemForm.inputTest"
              :hint="$t('problems.separateBySpace')"
              :label="$t('problems.inputTest')"
              lazy-rules
              :rules="[
                (val) => (val && val.length > 0) || $t('problems.mandatory'),
              ]"
              dense
              class="col"
            />

            <q-input
              filled
              v-model="problemForm.outputTest"
              :hint="$t('problems.separateBySpace')"
              :label="$t('problems.outputTest')"
              lazy-rules
              :rules="[
                (val) => (val && val.length > 0) || $t('problems.mandatory'),
              ]"
              dense
              class="col"
            />
          </div>

          <div class="row items-center q-py-sm justify-end">
            <q-btn
              type="submit"
              class="q-mr-sm"
              color="primary"
              :label="$t('action.save')"
              :loading="isLoadingCreateProblem"
            />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-dialog>
  <q-btn
    class="q-mb-md"
    color="primary"
    :label="t('action.add')"
    icon="mdi-plus"
    @click="createProblem = true"
  />
</template>
