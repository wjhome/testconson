<template>
  <div>
    <b-card class="mb-4 bg-light">
      <CardHeader title="Stop Plan Details"></CardHeader>
      <b-row>
        <b-col cols="4">
          <b-form-group label="停收郵件日期 (Mail Stop Date)">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              :disabled="$route.params.action == 'view'"
              v-model="stopPlan.mailStopDate"
              @input="updateValue('mailStopDate', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="4">
          <b-form-group label="停接虛擬電話日期 (Virtual Stop Date)">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              :disabled="$route.params.action == 'view'"
              v-model="stopPlan.virtualStopDate"
              @input="updateValue('virtualStopDate', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="4">
          <b-form-group label="停止傳真日期 (Fax Stop Date)">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              :disabled="$route.params.action == 'view'"
              v-model="stopPlan.faxStopDate"
              @input="updateValue('faxStopDate', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="停用服務備註 (Stop Remarks)">
            <b-form-textarea
              :disabled="$route.params.action == 'view'"
              v-model="stopPlan.stopRemarks"
              @input="updateValue('stopRemarks', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="退回按金總額 (Deposit Refund Amount)">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="stopPlan.depositRefundAmount"
              @input="updateValue('depositRefundAmount', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="退回按金日期 (Deposit Refund Date)">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              :disabled="$route.params.action == 'view'"
              v-model="stopPlan.depositRefundDate"
              @input="updateValue('depositRefundDate', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="退款詳情 (Refund Details)">
            <b-form-textarea
              :disabled="$route.params.action == 'view'"
              v-model="stopPlan.refundDetails"
              @input="updateValue('refundDetails', $event)"
            />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>
  </div>
</template>

<script setup>
const props = defineProps({
  stopPlan: {
    type: Object,
    default: () => ({
      mailStopDate: '',
      virtualStopDate: '',
      faxStopDate: '',
      stopRemarks: '',
      depositRefundAmount: '',
      depositRefundDate: '',
      refundDetails: '',
    }),
  },
});

const emit = defineEmits(['update:stopPlan']);

const updateValue = (propName, newValue) => {
  const newStopPlan = { ...props.stopPlan };
  newStopPlan[propName] = newValue;
  emit('update:stopPlan', newStopPlan);
};
</script>
