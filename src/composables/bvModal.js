import { getCurrentInstance } from 'vue';

export const useBvModal = () => {
  const app = getCurrentInstance();
  if (app) return app.proxy.$root.$bvModal;
};
