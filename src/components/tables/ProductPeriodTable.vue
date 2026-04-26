<template>
  <b-card class="mb-4">
    <div class="d-flex justify-content-between align-items-center w-100 mb-4">
      <h5 class="mb-0">時期</h5>
      <b-button variant="primary" size="sm" @click="showModal()">
        <b-icon class="mr-1" icon="plus" />
        <span>新增</span>
      </b-button>
    </div>
    <b-table :fields="fields" :items="items">
      <template #cell(actions)="data">
        <b-button class="mr-2" variant="warning" size="sm" @click="showModal()">
          <b-icon class="mr-1" icon="pencil" />
          <span>修改</span>
        </b-button>
        <b-button class="mr-2" variant="danger" size="sm">
          <b-icon class="mr-1" icon="x" />
          <span>刪除</span>
        </b-button>
      </template>
    </b-table>

    <ProductPeriodModal />
  </b-card>
</template>

<script setup>
import ProductPeriodModal from '@/components/modals/ProductPeriodModal.vue';
import { useBvModal } from '@/composables/bvModal';

const bvModal = useBvModal();

const fields = [
  { key: 'name', label: '名稱', thStyle: 'width: 40%' },
  {
    key: 'duration',
    label: '時長',
    thStyle: 'width: 40%',
    formatter: (value, key, item) => {
      if (item.isCustom) return '自訂';
      if (item.type === 'years') return `${value}(年)`;
      if (item.type === 'months') return `${value}(月)`;
      if (item.type === 'days') return `${value}(日)`;
      if (item.type === 'hours') return `${value}(小時)`;
      return 'N/A';
    },
  },
  { key: 'actions', label: '操作', thStyle: 'width: 20%' },
];

const items = [
  {
    name: '2個月',
    type: 'months',
    duration: 2,
    isCustom: false,
  },
];

const showModal = () => {
  bvModal.show('product-period-modal');
};
</script>
