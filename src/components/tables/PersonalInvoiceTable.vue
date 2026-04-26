<template>
  <b-card class="mb-4 bg-light border-0">
    <div class="d-flex justify-content-between align-items-center w-100 mb-4">
      <h5 class="mb-0">帳單及付款狀況</h5>
    </div>

    <!-- 加上 items 存在判斷 -->
    <b-table v-if="items && items.length" :fields="fields" :items="items">
      <!-- 修復：帳單編號 -->
      <template #cell(referenceNumber)="data">
        <span>
          {{ data.item.referenceNumber }}
          <span v-if="data.item.versionNumber">-{{ data.item.versionNumber }}</span>
        </span>
      </template>

      <!-- 修復：狀態 -->
      <template #cell(status)="data">
        <b-badge :variant="statusBadge[data.item.status]?.variant || 'secondary'">
          {{ statusBadge[data.item.status]?.label || data.item.status }}
        </b-badge>
      </template>

      <!-- 操作按鈕不動 -->
      <template #cell(actions)="data">
        <b-button class="mr-2" variant="dark" size="sm" @click="$router.push(`/invoices/${data.item.id}/view`)">
          <b-icon class="mr-1" icon="eye" />
          <span>查看</span>
        </b-button>
      </template>
    </b-table>

    <!-- 空資料提示 -->
    <div v-else class="text-center py-4 text-muted">暫無帳單資料</div>
  </b-card>
</template>

<script setup>
const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
});

const fields = [
  { key: 'referenceNumber', label: '帳單編號', thStyle: 'width: 40%' },
  { key: 'status', label: '狀態', thStyle: 'width: 40%' },
  { key: 'actions', label: '操作', thStyle: 'width: 20%' },
];

const statusBadge = {
  draft: { variant: 'secondary', label: '草稿' },
  posted: { variant: 'info', label: '已發送' },
  partial_paid: { variant: 'warning', label: '部分付款' },
  paid: { variant: 'primary', label: '已完成付款' },
  confirmed: { variant: 'success', label: '已確認' },
  cancelled: { variant: 'danger', label: '已作廢' },
};
</script>
