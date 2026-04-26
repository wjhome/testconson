<template>
  <b-modal id="product-discount-modal" size="xl" hide-header hide-footer no-close-on-backdrop no-close-on-esc>
    <div class="mb-4 d-flex align-items-center w-100">
      <b-button variant="light" @click="resetLine">&lsaquo;</b-button>
      <h4 class="mb-0">新增折扣</h4>
    </div>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12">
          <b-form-group label="名稱">
            <v-select
              :getOptionLabel="option => option.label"
              :disabled="$route.params.action == 'view'"
              :reduce="option => option.discountId"
              v-model="localSelectedDiscountId"
              :options="discountOptions"
              @input="changeDiscount"
            />
          </b-form-group>
        </b-col>

        <b-col cols="12">
          <b-form-group label="折扣運算">
            <div class="d-flex align-items-center">
              <b-form-checkbox class="ml-2" size="lg" v-model="selected" switch inline @change="switchCheckBox()"
                >%</b-form-checkbox
              >
              <b-form-input v-if="selected" v-model.number="discountRate" type="number" @input="calDiscountTotal" />
            </div>
          </b-form-group>
          <b-form-group label="折扣金額">
            <div class="d-flex align-items-center">
              <b-form-input v-model.number="localItem.totalAmount" type="number" />
            </div>
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-button variant="primary" block @click="index < 0 ? addDiscountItem() : updateDiscountItem()">
      <b-icon class="mr-1" icon="check" />
      <span>儲存</span>
    </b-button>
  </b-modal>
</template>

<script setup>
import { listDiscounts } from '@/api/product/discount';
import { useBvModal } from '@/composables/bvModal';
import { showToast, useBvToast } from '@/composables/bvToast';
import { onMounted, ref } from 'vue';

const bvModal = useBvModal();
const bvToast = useBvToast();

const props = defineProps({
  item: Object,
  index: Number,
  selectedDiscountId: Number,
  product: Object,
});
const selected = ref(false);

const discountRate = ref(0);
const discountOptions = ref([]);

const localItem = ref({ ...props.item });
const localSelectedDiscountId = ref(props.selectedDiscountId);

const changeDiscount = discountId => {
  const discount = discountOptions.value.find(item => item.discountId === discountId);

  localItem.value.discountId = discount.discountId;
  localItem.value.label = discount.label;
};

const emit = defineEmits(['addProductDiscount', 'updateProductDiscount']);

const addDiscountItem = () => {
  if (!localItem.value.discountId) {
    return showToast(bvToast, '請選擇折扣', 'danger');
  }
  emit('addProductDiscount', localItem.value);
  localItem.value = {};
  localSelectedDiscountId.value = null;
  selected.value = false;
  discountRate.value = 0;
};

const updateDiscountItem = () => {
  emit('updateProductDiscount', localItem.value, props.index);
};

const resetLine = () => {
  selected.value = false;
  discountRate.value = 0;
  bvModal.hide('product-discount-modal');
};

const calDiscountTotal = value => {
  if (selected.value) {
    props.product.grossAmount = props.product.price * props.product.quantity;
    localItem.value.totalAmount = parseFloat((props.product.grossAmount * (value / 100)).toFixed(2));
  } else {
    localItem.value.totalAmount = value;
  }
};

const switchCheckBox = value => {
  if (selected.value) {
  } else {
    discountRate.value = 0;
    localItem.value.totalAmount = 0;
  }
};

onMounted(async () => {
  const result = await listDiscounts();

  discountOptions.value = result.records.map(item => ({
    discountId: item.id,
    label: item.name,
  }));
});
</script>
