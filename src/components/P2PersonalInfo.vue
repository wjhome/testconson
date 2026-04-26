<template>
  <div>
    <PersonalInvoiceTable :items="companyInvoices" />
    <b-card class="mb-4 bg-light">
      <CardHeader title="備註 (Remark)"></CardHeader>
      <b-form-textarea
        :disabled="$route.params.action == 'view'"
        v-model="personInfo.remark"
        @input="updateValue('remark', $event)"
      />
    </b-card>
    <b-card class="mb-4 bg-light">
      <CardHeader title="其他"></CardHeader>
      <b-row>
        <b-col cols="6">
          <b-form-group label="客戶來源">
            <v-select
              :disabled="$route.params.action == 'view'"
              :options="customerSourceOptions"
              v-model="personInfo.customerSource"
              @input="updateValue('customerSource', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="停發群發電郵 (Unsubscribe)">
            <b-form-checkbox
              :disabled="$route.params.action == 'view'"
              v-model="personInfo.unsubscribe"
              @input="updateValue('unsubscribe', $event)"
            >
            </b-form-checkbox>
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>
  </div>
</template>

<script setup>
import PersonalInvoiceTable from '@/components/tables/PersonalInvoiceTable.vue';
import { globalStore } from '@/store/';

const { customerSourceOptions } = globalStore();

const props = defineProps({
  personInfo: {
    type: Object,
    default: () => ({
      customerSource: '',
      unsubscribe: false,
      remark: '',
    }),
  },
  companyInvoices: Array,
});

const emit = defineEmits(['update:personInfo']);

const updateValue = (propName, newValue) => {
  const newPersonInfo = { ...props.personInfo };
  newPersonInfo[propName] = newValue;
  emit('update:personInfo', newPersonInfo);
};
</script>
