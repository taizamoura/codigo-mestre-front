<script setup>
import { useRouter } from "vue-router";
import { loginState } from "../lib";
import { notifyPositive } from "src/helpers/notify";

const router = useRouter();

const { model, login } = loginState();

async function onSubmit() {
  await login().then(() => {
    router.push({ name: "dashboard" });
    notifyPositive("Login realizado com sucesso!");
  });
}
</script>

<template>
  <div class="bg-black window-height">
    <div class="column justify-center items-center window-height">
      <div class="row justify-center items-center">
        <q-form @submit="onSubmit" class="bg-white col-4 text-center card">
          <div class="row justify-center q-ma-md q-mb-none">
            <img class="col-10" src="/img/codigo-mestre.png" />
          </div>

          <div class="q-pb-lg q-px-lg">
            <div class="text-bold q-ma-sm">{{ $t("login.title") }}</div>
            <q-input
              v-model="model.email"
              :label="$t('login.user')"
              type="email"
              dense
              outlined
            >
              <template v-slot:prepend>
                <q-icon name="mdi-account-outline" size="1rem" />
              </template>
            </q-input>

            <q-input
              v-model="model.password"
              class="q-mt-md"
              :label="$t('login.password')"
              type="password"
              :rules="[(val) => (val && val.length > 0) || '']"
              dense
              outlined
            >
              <template v-slot:prepend>
                <q-icon name="mdi-lock-outline" size="1rem" />
              </template>
            </q-input>

            <q-btn
              class="text-center fit button"
              label="Login"
              type="submit"
              color="primary"
            />
          </div>
        </q-form>
      </div>

      <div class="text-center text-white q-mt-md">
        {{ $t("slogan") }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  border-radius: 15px;
}

.button {
  border-radius: 10px;
}

/* .negative-margin {
  margin-top: -80px;
} */
</style>
