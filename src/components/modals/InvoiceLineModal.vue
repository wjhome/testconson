<template>
  <b-modal id="invoice-line-modal" size="xl" hide-header hide-footer no-close-on-backdrop no-close-on-esc>
    <div class="mb-4 d-flex align-items-center w-100">
      <b-button variant="light" @click="resetLine">&lsaquo;</b-button>
      <h4 class="mb-0">{{ index > -1 ? '修改' : '新增' }}項目</h4>
    </div>
    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12">
          <b-form-group label="分類">
            <v-select
              :getOptionLabel="option => option.text"
              :reduce="option => option.value"
              v-model="line.categoryId"
              :disabled="$route.params.action == 'view'"
              :options="categoryOptions"
              @input="getProducts"
            />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="商品">
            <v-select
              :getOptionLabel="option => option.text"
              :reduce="option => option.value"
              v-model="line.productId"
              :disabled="$route.params.action == 'view'"
              :options="productOptions"
              @input="getProductDetails"
            />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="變化">
            <v-select
              :getOptionLabel="option => option.text"
              :reduce="option => option.value"
              v-model="line.productVariantId"
              :disabled="$route.params.action == 'view'"
              :options="productVariantOptions"
              @input="updateUnitPrice"
            />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="數量">
            <b-form-input v-model.number="line.quantity" type="number" @change="computedTotalAmount" />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="單價">
            <b-form-input v-model.number="line.price" type="number" @change="computedTotalAmount" />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="項目小計">
            <b-form-input v-model.number="line.totalAmount" disabled />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-card class="mb-4 bg-light border-0">
      <h5>商品描述</h5>
      <b-row>
        <b-col cols="12">
          <b-input-group v-for="(note, index) in line.notes" :prepend="note.title" :key="index" class="mb-2">
            <b-form-input v-model="note.content" aria-label=""></b-form-input>
            <b-input-group-append is-text>
              <b-form-checkbox v-model="note.isHidden" variant="danger" switch class="mr-n2 mb-n1">
                {{ !note.isHidden ? '隱藏' : '顯示' }}
              </b-form-checkbox>
            </b-input-group-append>
          </b-input-group>
        </b-col>
      </b-row>
    </b-card>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="折扣">
        <b-button
          :disabled="$route.params.action == 'view'"
          variant="primary"
          size="sm"
          @click="showInvoiceDiscountModal"
        >
          <b-icon class="mr-1" icon="plus" />
          <span>新增</span>
        </b-button>
      </CardHeader>

      <b-table v-if="line.discounts?.length > 0" :items="line.discounts" :fields="fields" class="mt-2">
        <template #cell(totalAmount)="data">
          <span>${{ data.value.toFixed(2) }}</span>
        </template>
        <template #cell(actions)="data">
          <b-button
            :disabled="$route.params.action == 'view'"
            class="mr-2"
            variant="danger"
            size="sm"
            @click="removeDiscountLine(data.index)"
          >
            <b-icon class="mr-1" icon="x" />
            <span>刪除</span>
          </b-button>
        </template>
      </b-table>

      <ProductDiscountModal
        :product="line"
        :item="selectedDiscountItem"
        :selectedDiscountId="selectedDiscountItem.discountId"
        :index="discountItemIndex ?? -1"
        @addProductDiscount="addDiscountItem"
        @updateProductDiscount="updateDiscountItem"
      />
    </b-card>

    <b-button v-if="index >= 0" variant="primary" block @click="updateInvoiceLine">
      <b-icon class="mr-1" icon="check" />
      <span>修改</span>
    </b-button>

    <b-button v-else variant="primary" block @click="addInvoiceLine">
      <b-icon class="mr-1" icon="check" />
      <span>儲存</span>
    </b-button>
  </b-modal>
</template>

<script setup>
import { getProduct } from '@/api/product';
import { getCategory, listCategories } from '@/api/product/category';
import { useBvModal } from '@/composables/bvModal';
import { DateTime } from 'luxon';
import { onMounted, ref, watch } from 'vue';

import ProductDiscountModal from './ProductDiscountModal.vue';

const bvModal = useBvModal();

const props = defineProps({
  line: Object,
  index: Number,
  selectedProductId: Number,
  selectedProductVariantId: Number,
});

const fields = [
  { key: 'label', label: '名稱', thStyle: 'width: 20%' },
  { key: 'totalAmount', label: '總折扣金額', thStyle: 'width: 50%' },
  { key: 'actions', label: '操作', thStyle: 'width: 30%' },
];

const selectedDiscountItem = ref({
  discountId: 0,
  label: '',
  currency: 'hkd',
  totalAmount: 0,
  remarks: '',
});

const discountItemIndex = ref(-1);

const showInvoiceDiscountModal = () => {
  bvModal.show('product-discount-modal');
};

const updateInvoiceDiscountModal = (item, index) => {
  selectedDiscountItem.value = item;
  discountItemIndex.value = index;
  bvModal.show('product-discount-modal');
};

const addDiscountItem = item => {
  (props.line.discounts || (props.line.discounts = [])).push(item);
  props.line.discountAmount = props.line.discounts.reduce((acc, cur) => acc + cur.totalAmount, 0);
  computedTotalAmount();
  bvModal.hide('product-discount-modal');
  selectedDiscountItem.value = {};
  discountItemIndex.value = -1;
};

const updateDiscountItem = (item, index) => {
  props.line.discounts[index] = item;
  bvModal.hide('product-discount-modal');
  selectedDiscountItem.value = {};
  discountItemIndex.value = -1;
};

const categoryOptions = ref([{ text: '請選擇分類', value: null, disabled: true }]);

const getCategories = async () => {
  const result = await listCategories();
  categoryOptions.value = result.records.map(category => ({ text: category.name, value: category.id }));
};

const productOptions = ref([{ text: '請選擇商品', value: null, disabled: true }]);

const getProducts = async categoryId => {
  const result = await getCategory(categoryId);
  productOptions.value = result.products.map(product => ({ text: product.name, value: product.id }));
  props.line.productId = null;
  props.line.productVariantId = null;
  props.line.price = 0;
  props.line.quantity = 1;
  computedTotalAmount();
};

watch(
  () => props.index,
  async value => {
    if (value > -1) {
      await getLineOptions();
    }
  }
);

const getLineOptions = async () => {
  await getCategories();
  const result = await getCategory(props.line.categoryId);
  productOptions.value = result.products.map(product => ({ text: product.name, value: product.id }));
  const product = await getProduct(props.line.productId);
  productVariantOptions.value = product.variants.map(variant => ({ text: variant.name, value: variant.id }));
};

const productVariantOptions = ref([{ text: '請選擇變化', value: null, disabled: true }]);
const productNotes = ref([]);

const getProductDetails = async productId => {
  const result = await getProduct(productId);
  props.line.product = result;
  props.line.productId = result.id;
  props.line.label = result.name;
  props.line.currency = result.currency;
  props.line.price = result.price;
  productVariantOptions.value = result.variants.map(variant => ({ text: variant.name, value: variant.id }));
  props.line.notes = result.notes.map(note => ({
    title: note.title ?? '',
    content: note.content ?? '',
    isHidden: note.isHidden ?? true,
  }));
  computedTotalAmount();
};

const updateUnitPrice = variantId => {
  const variant = props.line.product.variants.find(item => item.id === variantId);
  props.line.price = variant.price;
  props.line.quantity = 1;
  props.line.label = props.line.product.name + ' - ' + variant.name;
  computedTotalAmount();
};

const computedTotalAmount = () => {
  props.line.grossAmount = props.line.quantity * props.line.price;
  props.line.totalAmount = props.line.grossAmount - props.line.discountAmount;
};

const convertStartDate = ctx => {
  if (ctx && ctx.selectedDate) {
    const date = DateTime.local(ctx?.selectedDate).toSQL();
    props.line.startedAt = date;
  }
};

const convertEndDate = ctx => {
  if (ctx && ctx.selectedDate) {
    const date = DateTime.local(ctx.selectedDate).toSQL();
    props.line.endedAt = date;
  }
};

const productPeriodOptions = [
  { text: '請選擇時期', value: null, disabled: true },
  { text: '2個月', value: 1 },
];

const emit = defineEmits(['addInvoiceLine']);

const addInvoiceLine = () => {
  emit('addInvoiceLine', props.line);
};

const updateInvoiceLine = () => {
  emit('updateInvoiceLine', props.line, props.index);
};

const resetLine = () => {
  bvModal.hide('invoice-line-modal');
};

const removeDiscountLine = index => {
  props.line.discounts.splice(index, 1);
  props.line.discountAmount = props.line.discounts.reduce((acc, cur) => acc + cur.totalAmount, 0);
  computedTotalAmount();
};

onMounted(async () => {
  await getCategories();
});
</script>
