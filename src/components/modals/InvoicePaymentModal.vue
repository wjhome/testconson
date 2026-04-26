<template>
  <b-modal id="invoice-payment-modal" size="xl" hide-header hide-footer no-close-on-backdrop no-close-on-esc>
    <b-card class="mb-4">
      <div class="d-flex justify-content-between align-items-center w-100">
        <h4 class="mb-0">新增付款</h4>
      </div>
    </b-card>

    <b-card class="mb-4">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12" md="6">
          <b-form-group label="類型">
            <b-form-select :options="typeOptions" />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="日期">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
            />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="付款小計">
            <b-form-input type="number" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-card>
      <b-row>
        <b-col cols="12" md="6">
          <b-button variant="secondary" block @click="$bvModal.hide('invoice-payment-modal')">
            <b-icon class="mr-1" icon="x" />
            <span>返回</span>
          </b-button>
        </b-col>
        <b-col cols="12" md="6">
          <b-button variant="primary" block @click="$bvModal.hide('invoice-payment-modal')">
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
  { text: '現金', value: 'cash' },
  { text: '轉帳', value: 'transfer' },
  { text: '支票', value: 'cheque' },
];
</script>
