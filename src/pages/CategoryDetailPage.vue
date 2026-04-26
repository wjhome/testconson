<template>
  <b-container fluid class="py-4">
    <Header
      :id="$route.params.id"
      :action="$route.params.action"
      title="類別"
      @handleDelete="removeCategoryItem($route.params.id)"
    />

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12" md="6">
          <b-form-group label="部門">
            <v-select
              :getOptionLabel="option => option.text"
              :reduce="option => option.value"
              v-model="category.departmentType"
              :disabled="$route.params.action == 'view'"
              :options="departmentTypeOptions"
            >
            </v-select>
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="名稱">
            <b-form-input v-model="category.name" :disabled="$route.params.action == 'view'" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="產品"></CardHeader>
      <b-table :fields="fields" :items="category.products" sort-icon-left striped>
        <template #cell(actions)="data">
          <b-button class="mr-2" variant="dark" size="sm" @click="$router.push(`/products/${data.item.id}/view`)">
            <b-icon class="mr-1" icon="eye" />
            <span>查看</span>
          </b-button>
          <b-button class="mr-2" variant="warning" size="sm" @click="$router.push(`/products/${data.item.id}/edit`)">
            <b-icon class="mr-1" icon="pencil" />
            <span>修改</span>
          </b-button>
        </template>
      </b-table>
    </b-card>

    <b-button v-if="$route.params.id == 'create'" block variant="primary" @click="createCategoryItem">
      <b-icon class="mr-1" icon="check" />
      <span>儲存</span>
    </b-button>
    <b-button v-else block variant="warning" @click="updateCategoryItem" v-show="$route.params.action == 'edit'">
      <b-icon class="mr-1" icon="check" />
      <span>修改</span>
    </b-button>
  </b-container>
</template>

<script setup>
import { createCategory, deleteCategory, getCategory, updateCategory } from '@/api/product/category';
import Header from '@/components/Header.vue';
import { globalStore, useApiStore } from '@/store/';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router/composables';
import { useRouter } from 'vue-router/composables';

const apiStore = useApiStore();
const router = useRouter();
const route = useRoute();
const { departmentTypeOptions } = globalStore();
const category = ref({
  departmentType: null,
  name: '',
});
const fields = [
  { key: 'name', label: '名稱', sortable: true },
  { key: 'price', label: '價格', sortable: true },
  { key: 'actions', label: '操作' },
];

const validateCategoryItem = () => {
  const { departmentType, name } = category.value;
  if (!departmentType) {
    apiStore.showMessage('類型不能為空', 'warning');
    return false;
  }
  if (!name) {
    apiStore.showMessage('名稱不能為空', 'warning');
    return false;
  }
  return true;
};

const categoryBody = () => {
  const { departmentType, name } = category.value;
  return { departmentType, name };
};

const fetchCategoryItem = async id => {
  const result = await apiStore.handleApiCall(() => getCategory(id), '獲取類別信息成功', '獲取類別信息失敗');
  category.value = result;
};

const createCategoryItem = async () => {
  if (!validateCategoryItem()) return;
  const body = categoryBody();
  await apiStore.handleApiCall(() => createCategory(body), '新增類別成功', '新增類別失敗');
  router.push('/categories');
};

const updateCategoryItem = async () => {
  if (!validateCategoryItem()) return;
  const body = categoryBody();
  await apiStore.handleApiCall(() => updateCategory(route.params.id, body), '修改類別成功', '修改類別失敗');
  router.push('/categories');
};

const removeCategoryItem = async id => {
  await apiStore.handleApiCall(() => deleteCategory(id), '刪除成功', '刪除失敗');
  router.push('/categories');
};

onMounted(async () => {
  if (route.params.id !== 'create') {
    await fetchCategoryItem(route.params.id);
  } else {
    category.value = {
      departmentType: null,
      name: '',
    };
  }
});
</script>
