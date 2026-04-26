import { BootstrapVue, IconsPlugin, ToastPlugin } from 'bootstrap-vue';
import 'bootstrap-vue/dist/bootstrap-vue.css';
import 'bootstrap/dist/css/bootstrap.css';
import { createPinia } from 'pinia';
import Vue from 'vue';
import vSelect from 'vue-select';
import 'vue-select/dist/vue-select.css';

import App from './App.vue';
import './assets/css/custom.css';
import CardHeader from './components/CardHeader.vue';
import DeleteModal from './components/modals/DeleteModal.vue';
import router from './router';
import { startTokenRefresh } from './utils/authGuard';

const pinia = createPinia();
Vue.use(pinia);
Vue.use(BootstrapVue);
Vue.use(IconsPlugin);
Vue.use(ToastPlugin);
Vue.component('v-select', vSelect);
Vue.component('CardHeader', CardHeader);
Vue.component('DeleteModal', DeleteModal);

new Vue({
  router,
  render: h => h(App),
}).$mount('#app');

// ✅ 啟動 token 自動刷新
startTokenRefresh();

