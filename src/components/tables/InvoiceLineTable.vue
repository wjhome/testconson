<template>
  <b-card class="mb-4 bg-light border-0">
    <div class="mb-2 d-flex justify-content-between align-items-center w-100">
      <h5 class="mb-0">項目</h5>
      <b-button :disabled="disabled" variant="primary" size="sm" @click="showModal()">
        <b-icon class="mr-1" icon="plus" />
        <span>新增</span>
      </b-button>
    </div>
    <b-table v-if="items.length > 0" :fields="fields" :items="items" striped stickyHeader :noCollapse="false" hover>
      <template #cell(discountAmount)="data">
        <span>${{ data.value == '' ? 0 : data.value }}</span>
      </template>
      <template #cell(price)="data">
        <span>${{ data.value.toFixed(2) }}</span>
      </template>
      <template #cell(totalAmount)="data">
        <span>${{ data.value.toFixed(2) }}</span>
      </template>
      <template #cell(notes)="data">
        <div v-for="(note, index) in data.value" :key="index">
          <span v-if="note.isHidden">
            {{ note.title + ' ' + note.content }}
          </span>
        </div>
      </template>
      <template #cell(actions)="data">
        <div class="d-flex" style="width: 160px">
          <b-button
            :disabled="disabled"
            class="mr-2"
            variant="warning"
            size="sm"
            @click="updateInvoiceLineModal(data.item, data.index)"
          >
            <b-icon class="mr-1" icon="pencil" />
            <span>修改</span>
          </b-button>
          <b-button :disabled="disabled" class="mr-2" variant="danger" size="sm" @click="removeInvoiceLine(data.index)">
            <b-icon class="mr-1" icon="x" />
            <span>刪除</span>
          </b-button>
        </div>
      </template>
    </b-table>
    <InvoiceLineModal
      :line="selectedLineItem"
      :selectedProductId="selectedLineItem.productId"
      :selectedProductVariantId="selectedLineItem.productVariantId"
      :index="lineItemIndex"
      @addInvoiceLine="addInvoiceLine"
      @updateInvoiceLine="updateInvoiceLine"
    />
  </b-card>
</template>

<script setup>
import { getProduct } from '@/api/product';
import InvoiceLineModal from '@/components/modals/InvoiceLineModal.vue';
import { useBvModal } from '@/composables/bvModal';
import { onMounted, ref } from 'vue';

const props = defineProps({
  items: Array,
  invoice: Object,
  disabled: Boolean,
});

const emit = defineEmits(['updateInvoiceLines']);

const bvModal = useBvModal();

const fields = [
  { key: 'label', label: '商品名稱', thStyle: 'width: 20%' },
  { key: 'notes', label: '商品描述', thStyle: 'width: 20%' },
  { key: 'discounts[0].label', label: '折扣名稱', thStyle: 'width: 20%' },
  { key: 'discountAmount', label: '折扣金額', thStyle: 'width: 10%' },
  { key: 'totalAmount', label: '小計(項目總額)', thStyle: 'width: 10%' },
  { key: 'actions', label: '操作', thStyle: 'width: 20%', stickyColumn: true },
];

const selectedLineItem = ref({});

const resetSelectedLineItem = () => {
  selectedLineItem.value = {
    categoryId: 0,
    productId: 0,
    productVariantId: 0,
    label: '',
    currency: '',
    quantity: 1,
    price: 0,
    grossAmount: 0,
    discountAmount: 0,
    totalAmount: 0,
    remarks: '',
    discounts: [],
    notes: [],
  };
  lineItemIndex.value = -1;
};

const lineItemIndex = ref(-1);

const showModal = () => {
  resetSelectedLineItem();
  bvModal.show('invoice-line-modal');
};

const updateInvoiceLineModal = async (invoiceLine, index) => {
  const product = await getProduct(invoiceLine.productId);
  invoiceLine.categoryId = product.categoryId;
  selectedLineItem.value = invoiceLine;
  lineItemIndex.value = index;
  bvModal.show('invoice-line-modal');
};

const addInvoiceLine = invoiceLine => {
  props.items.push(invoiceLine);
  bvModal.hide('invoice-line-modal');
  resetSelectedLineItem();
  emit('updateInvoiceLines', props.items);
};

const updateInvoiceLine = (invoiceLine, index) => {
  props.items[index] = invoiceLine;
  bvModal.hide('invoice-line-modal');
  selectedLineItem.value = {};
  lineItemIndex.value = -1;
  emit('updateInvoiceLines', props.items);
};

const removeInvoiceLine = index => {
  props.items.splice(index, 1);
  emit('updateInvoiceLines', props.items);
};

onMounted(() => {
  resetSelectedLineItem();
});
</script>
