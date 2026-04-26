<template>
  <b-container fluid class="py-4">
    <Header
      :id="$route.params.id"
      :action="$route.params.action"
      @handleDelete="removeProductItem($route.params.id)"
      title="商品"
    />

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12" md="6">
          <b-form-group label="名稱">
            <b-form-input v-model="product.name" :disabled="$route.params.action == 'view'" />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="詳述">
            <b-form-input v-model="product.description" :disabled="$route.params.action == 'view'" />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="分類">
            <v-select
              :getOptionLabel="option => option.text"
              :reduce="option => option.value"
              v-model="product.categoryId"
              :disabled="$route.params.action == 'view'"
              :options="categoryOptions"
            />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="單價">
            <b-form-input v-model.number="product.price" :disabled="$route.params.action == 'view'" type="number" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>
    <ProductNoteTable :items="product.notes" @updateProductItem-notes="updateNotes" />

    <ProductVariantTable :items="product.variants" @updateProductItem-variants="updateVariants" />

    <b-button v-if="$route.params.id == 'create'" variant="primary" block @click="createProductItem">
      <b-icon class="mr-1" icon="check" />
      <span>儲存</span>
    </b-button>
    <b-button v-else block variant="warning" @click="updateProductItem" v-show="$route.params.action == 'edit'">
      <b-icon class="mr-1" icon="check" />
      <span>修改</span>
    </b-button>
  </b-container>
</template>

<script setup>
import { createProduct, deleteProduct, getProduct, updateProduct } from '@/api/product';
import { listCategories } from '@/api/product/category';
import Header from '@/components/Header.vue';
import ProductNoteTable from '@/components/tables/ProductNoteTable.vue';
import ProductVariantTable from '@/components/tables/ProductVariantTable.vue';
import { useApiStore } from '@/store/';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router/composables';
import { useRouter } from 'vue-router/composables';

const apiStore = useApiStore();
const route = useRoute();
const router = useRouter();
const product = ref({
  categoryId: 0,
  name: '',
  description: '',
  price: 0,
  notes: [],
  variants: [],
});
const categoryOptions = ref([]);

const updateNotes = notes => {
  product.value.notes = notes;
};

const updateVariants = variants => {
  product.value.variants = variants;
};

const productBody = () => {
  return {
    categoryId: product.value.categoryId,
    name: product.value.name,
    description: product.value.description,
    price: product.value.price,
    variants: product.value.variants,
    notes: product.value.notes,
  };
};

const createProductItem = async () => {
  if (!product.value.categoryId) {
    apiStore.showMessage('請選擇分類', 'warning');
    return;
  }
  const body = productBody();
  await apiStore.handleApiCall(() => createProduct(body), '新增商品成功', '新增商品失敗');
  router.push('/products');
};

const updateProductItem = async () => {
  const updateProductBody = {
    categoryId: product.value.categoryId,
    name: product.value.name,
    description: product.value.description,
    price: product.value.price,
    variants: product.value.variants,
    notes: product.value.notes,
  };
  await apiStore.handleApiCall(() => updateProduct(route.params.id, updateProductBody), '修改商品成功', '修改商品失敗');
  router.push('/products');
};

const removeProductItem = async id => {
  await apiStore.handleApiCall(() => deleteProduct(id), '刪除商品成功', '刪除商品失敗');
  router.push('/products');
};

const fetchProductItem = async id => {
  const result = await apiStore.handleApiCall(() => getProduct(id), '獲取商品成功', '獲取商品失敗');
  product.value = result;
};

const fetchCategories = async () => {
  const result = await apiStore.handleApiCall(() => listCategories(), '獲取分類成功', '獲取分類失敗');
  categoryOptions.value = result.records.map(category => ({
    value: category.id,
    text: category.name,
  }));
};

onMounted(async () => {
  await fetchCategories();

  if (route.params.id !== 'create') {
    await fetchProductItem(route.params.id);
  }
});
</script>
