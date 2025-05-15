import { reactive } from "vue";

import { useAuthState } from "../../states/auth";
import { i18n } from "../../boot/i18n";
import { notifyNegative } from "src/helpers/notify";

const { t } = i18n.global;

const loginState = () => {
  const model = reactive({
    email: null,
    password: null,
  });

  const store = useAuthState();

  const login = async () => {
    try {
      await store.login({ email: model.email, password: model.password });
    } catch (err) {
      const message = err.message;
      const errorTranslation =
        t(`login.error.${message}`) || t(`login.error.generic`);
      notifyNegative(errorTranslation);
    }
  };

  return {
    model,
    login,
  };
};

export { loginState };
