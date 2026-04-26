<template>
  <b-card class="mb-4 bg-light border-0">
    <CardHeader title="折扣">
      <b-button :disabled="disabled" variant="primary" size="sm" @click="showInvoiceDiscountModal">
        <b-icon class="mr-1" icon="plus" />
        <span>新增</span>
      </b-button>
    </CardHeader>

    <b-table v-if="items.length > 0" :fields="fields" :items="items">
      <template #cell(totalAmount)="data">
        <span>${{ data.value.toFixed(2) }}</span>
      </template>
      <template #cell(actions)="data">
        <b-button :disabled="disabled" class="mr-2" variant="danger" size="sm" @click="removeDiscountLine(data.index)">
          <b-icon class="mr-1" icon="x" />
          <span>刪除</span>
        </b-button>
      </template>
    </b-table>

    <InvoiceDiscountModal
      :invoice="invoice"
      :item="selectedDiscountItem"
      :selectedDiscountId="selectedDiscountItem.discountId"
      :index="discountItemIndex ?? -1"
      @addDiscountItem="addDiscountItem"
      @updateDiscountItem="updateDiscountItem"
    />
  </b-card>
</template>

<script setup>
import InvoiceDiscountModal from '@/components/modals/InvoiceDiscountModal.vue';
import { useBvModal } from '@/composables/bvModal';
import { ref } from 'vue';

const props = defineProps({
  items: Array,
  invoice: Object,
  disabled: Boolean,
});
const emit = defineEmits(['updateInvoiceDiscounts']);

const bvModal = useBvModal();
const selectedDiscountItem = ref({
  discountId: 0,
  label: '',
  currency: 'hkd',
  totalAmount: 0,
  remarks: '',
});

const discountItemIndex = ref(-1);

const fields = [
  { key: 'label', label: '名稱', thStyle: 'width: 20%' },
  { key: 'totalAmount', label: '總折扣金額', thStyle: 'width: 60%' },
  { key: 'actions', label: '操作', thStyle: 'width: 20%' },
];

const showInvoiceDiscountModal = async () => {
  bvModal.show('invoice-discount-modal');
};

const updateInvoiceDiscountModal = (item, index) => {
  selectedDiscountItem.value = item;
  discountItemIndex.value = index;
  bvModal.show('invoice-discount-modal');
};

const addDiscountItem = invoiceDiscount => {
  props.items.push(invoiceDiscount);
  bvModal.hide('invoice-discount-modal');
  selectedDiscountItem.value = {};
  discountItemIndex.value = -1;
  emit('updateInvoiceDiscounts', props.items);
};

const updateDiscountItem = (invoiceDiscount, index) => {
  props.items[index] = invoiceDiscount;
  bvModal.hide('invoice-discount-modal');
  selectedDiscountItem.value = {};
  discountItemIndex.value = -1;
  emit('updateInvoiceDiscounts', props.items);
};

const removeDiscountLine = index => {
  props.items.splice(index, 1);
  emit('updateInvoiceDiscounts', props.items);
};
</script>
