<template>
  <b-card class="mb-4">
    <div class="d-flex justify-content-between align-items-center w-100 mb-4">
      <h5 class="mb-0">付款</h5>
      <b-button variant="primary" @click="showModal()">
        <b-icon class="mr-1" icon="plus" />
        <span>新增</span>
      </b-button>
    </div>

    <b-table :fields="fields" :items="items">
      <template #cell(total)="data">
        <span>${{ data.value.toFixed(2) }}</span>
      </template>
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

    <InvoicePaymentModal />
  </b-card>
</template>

<script setup>
import InvoicePaymentModal from '@/components/modals/InvoicePaymentModal.vue';
import { useBvModal } from '@/composables/bvModal';
import { DateTime } from 'luxon';

const bvModal = useBvModal();

const fields = [
  { key: 'number', label: '編號', thStyle: 'width: 30%' },
  {
    key: 'type',
    label: '類型',
    thStyle: 'width: 15%',
    formatter: value => {
      if (value === 'cash') return '現金';
      if (value === 'transfer') return '轉帳';
      if (value === 'cheque') return '支票';
      return 'N/A';
    },
  },
  {
    key: 'date',
    label: '日期',
    thStyle: 'width: 15%',
    formatter: value => {
      return DateTime.fromSQL(value).toFormat('yyyy-MM-dd');
    },
  },
  { key: 'total', label: '小計', thStyle: 'width: 15%' },
  { key: 'actions', label: '操作', thStyle: 'width: 20%' },
];

const items = [
  {
    number: 'I-CB-202410-0001-P01',
    type: 'transfer',
    date: '2024-01-01 00:00:00.000+08',
    total: 300,
  },
];

const showModal = () => {
  bvModal.show('invoice-payment-modal');
};
</script>
