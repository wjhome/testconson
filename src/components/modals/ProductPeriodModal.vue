<template>
  <b-modal id="product-period-modal" size="xl" hide-header hide-footer no-close-on-backdrop no-close-on-esc>
    <b-card class="mb-4">
      <div class="d-flex justify-content-between align-items-center w-100">
        <h4 class="mb-0">新增時期</h4>
      </div>
    </b-card>

    <b-card class="mb-4">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12" md="6">
          <b-form-group label="名稱">
            <b-form-input />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="類型">
            <b-form-select :options="typeOptions" />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="是否自訂時長">
            <b-form-checkbox class="mt-2">啟用</b-form-checkbox>
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="時長">
            <b-form-input type="number" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-card>
      <b-row>
        <b-col cols="12" md="6">
          <b-button variant="secondary" block @click="$bvModal.hide('product-period-modal')">
            <b-icon class="mr-1" icon="x" />
            <span>返回</span>
          </b-button>
        </b-col>
        <b-col cols="12" md="6">
          <b-button variant="primary" block @click="$bvModal.hide('product-period-modal')">
            <b-icon class="mr-1" icon="check" />
            <span>儲存</span>
          </b-button>
        </b-col>
      </b-row>
    </b-card>
  </b-modal>
</template>

<script setup>
const typeOptions = [
  { text: '請選擇類型', value: null, disabled: true },
  { text: '年', value: 'years' },
  { text: '月', value: 'months' },
  { text: '日', value: 'days' },
  { text: '小時', value: 'hours' },
];
</script>
