import { getCurrentInstance } from 'vue';

export const useBvToast = () => {
  const app = getCurrentInstance();
  if (app) return app.proxy.$root.$bvToast;
};

export const showToast = (bvToast, message, variant, title = '提示') => {
  bvToast.toast(message, {
    title,
    variant,
    autoHideDelay: 100,
  });
};
