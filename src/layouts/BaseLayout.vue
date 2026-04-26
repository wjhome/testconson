<template>
  <div>
    <b-navbar toggleable="xl" variant="light" sticky>
      <b-navbar-brand to="/">
        <img class="mb-1" src="../assets/logo.png" height="24px" />
      </b-navbar-brand>

      <b-navbar-toggle target="nav-collapse" />

      <b-collapse id="nav-collapse" class="ml-2" is-nav>
        <b-navbar-nav>
          <template v-for="route in routes">
            <b-nav-item v-if="route.path" :href="route.path">
              <b-icon class="mr-1" :icon="route.icon" />
              <span class="ml-2 mr-1">{{ route.label }}</span>
            </b-nav-item>
            <b-nav-item-dropdown v-else>
              <template #button-content>
                <b-icon :icon="route.icon" />
                <span class="ml-2 mr-1">{{ route.label }}</span>
              </template>
              <template v-for="child in route.children ?? []">
                <b-dropdown-item :href="child.path">
                  {{ child.label }}
                </b-dropdown-item>
              </template>
            </b-nav-item-dropdown>
          </template>
        </b-navbar-nav>
        <b-navbar-nav class="ml-auto">
          <b-nav-item-dropdown right>
            <template #button-content>
              <b-icon class="mr-1" icon="person" />
              <span class="ml-2 mr-1">{{ `${staff?.firstName} ${staff?.lastName}` }}</span>
            </template>
            <b-dropdown-item disabled>{{ `${staff?.email}` }}</b-dropdown-item>
            <b-dropdown-item @click="$router.push('/docs')">API Docs </b-dropdown-item>
            <b-dropdown-item @click="$bvModal.show('support-modal')">聯絡技術支援</b-dropdown-item>
            <b-dropdown-item href="https://www.conson.com.hk" target="_blank">聯絡表格連結</b-dropdown-item>
            <b-dropdown-divider />
            <b-dropdown-item @click="logout">登出</b-dropdown-item>
          </b-nav-item-dropdown>
        </b-navbar-nav>
      </b-collapse>
    </b-navbar>
    <SupportModal message="請聯絡技術支援 - Tyco Technology Limited" title="技術支援" supportEmail="info@tyco-hk.com" />
    <router-view />
  </div>
</template>

<script setup>
import SupportModal from '@/components/modals/SupportModal.vue';
import { useBvModal } from '@/composables/bvModal';
import { showToast, useBvToast } from '@/composables/bvToast';
import { userLogin } from '@/store/';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router/composables';

const router = useRouter();
const login = userLogin();
const bvModal = useBvModal();
const bvToast = useBvToast();
const { staff } = storeToRefs(login);

const routes = [
  {
    label: '銷售',
    icon: 'receipt',
    children: [
      { label: '報價', path: '/quotes' },
      { label: '帳單', path: '/invoices' },
      { label: '收據', path: '/receipts' },
    ],
  },
  {
    label: '目錄',
    icon: 'journal-bookmark',
    children: [
      { label: '分類', path: '/categories' },
      { label: '商品', path: '/products' },
      { label: '備註', path: '/notes' },
      { label: '折扣', path: '/discounts' },
    ],
  },
  {
    label: '關係',
    icon: 'people',
    children: [
      { label: '聯絡', path: '/contacts' },
      { label: '公司', path: '/companies' },
    ],
  },
  {
    label: '檔案',
    icon: 'file-earmark',
    path: '/files',
  },
  {
    label: '報表',
    icon: 'bar-chart-line-fill',
    children: [
      // { label: '員工報告', path: '/staff-report' },
      { label: '商品報告', path: '/product-report' },
      { label: '帳單報告', path: '/invoice-report' },
      { label: '收據報告', path: '/receipt-report' },
    ],
  },
  {
    label: '用戶',
    icon: 'key',
    children: [
      { label: '角色', path: '/roles' },
      { label: '用戶', path: '/users' },
      { label: '通告', path: '/notices' },
    ],
  },
];

const logout = () => {
  try {
    login.signOut();
    showToast(bvToast, '登出成功', 'success');
    router.push('/login');
  } catch (error) {
    showToast(bvToast, '登出失敗', 'danger');
    console.error(error);
  }
};
</script>

<style scoped></style>
