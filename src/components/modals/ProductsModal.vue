<template>
  <b-modal id="products-modal" size="xl" hide-header hide-footer no-close-on-backdrop no-close-on-esc>
    <div class="mb-4 d-flex align-items-center w-100">
      <b-button variant="light" @click="$bvModal.hide('products-modal')">&lsaquo;</b-button>
      <h4 class="mb-0">新增附加</h4>
    </div>

    <b-card class="mb-4">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12">
          <b-form-group label="附加">
            <b-form-select v-model="selectedProduct" :options="productOptions" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-button variant="primary" block @click="addProduct">
      <b-icon class="mr-1" icon="check" />
      <span>儲存</span>
    </b-button>
  </b-modal>
</template>

<script setup>
import { getProduct, listProducts } from '@/api/product';
import { onMounted, ref } from 'vue';

const props = defineProps({
  selectedProducts: Array,
});

const selectedProduct = ref({});
const productOptions = ref();
const products = ref([]);
const emit = defineEmits(['addProduct']);

const addProduct = async () => {
  emit('addProduct', await getProduct(selectedProduct.value));
};

const getProductOptions = async () => {
  const result = await listProducts();
  products.value = result.records;
  productOptions.value = [
    { value: null, text: '請選擇附加', disabled: true },
    ...result.records.map(product => ({
      value: product.id,
      text: product.name,
    })),
  ];

  productOptions.value.forEach(product => {
    if (props.selectedproducts.some(selectedProduct => selectedProduct.id === product.value)) {
      product.disabled = true;
    }
  });
};

onMounted(async () => {
  await getProductOptions();
});
</script>
