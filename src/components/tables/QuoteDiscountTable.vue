<template>
  <b-card class="mb-4 bg-light border-0">
    <CardHeader title="折扣">
      <b-button :disabled="disabled" variant="primary" size="sm" @click="showQuoteDiscountModal">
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

    <QuoteDiscountModal
      :quote="quote"
      :item="selectedDiscountItem"
      :selectedDiscountId="selectedDiscountItem.discountId"
      :index="discountItemIndex ?? -1"
      @addDiscountItem="addDiscountItem"
      @updateDiscountItem="updateDiscountItem"
    />
  </b-card>
</template>

<script setup>
import QuoteDiscountModal from '@/components/modals/QuoteDiscountModal.vue';
import { useBvModal } from '@/composables/bvModal';
import { ref } from 'vue';

const props = defineProps({
  items: Array,
  quote: Object,
  disabled: Boolean,
});
const emit = defineEmits(['updateQuoteDiscounts']);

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

const showQuoteDiscountModal = async () => {
  bvModal.show('quote-discount-modal');
};

const updateQuoteDiscountModal = (item, index) => {
  selectedDiscountItem.value = item;
  discountItemIndex.value = index;
  bvModal.show('quote-discount-modal');
};

const addDiscountItem = quoteDiscount => {
  props.items.push(quoteDiscount);
  bvModal.hide('quote-discount-modal');
  selectedDiscountItem.value = {};
  discountItemIndex.value = -1;
  emit('updateQuoteDiscounts', props.items);
};

const updateDiscountItem = (quoteDiscount, index) => {
  props.items[index] = quoteDiscount;
  bvModal.hide('quote-discount-modal');
  selectedDiscountItem.value = {};
  discountItemIndex.value = -1;
  emit('updateQuoteDiscounts', props.items);
};

const removeDiscountLine = index => {
  props.items.splice(index, 1);
  emit('updateQuoteDiscounts', props.items);
};
</script>
