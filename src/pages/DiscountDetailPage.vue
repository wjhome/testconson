<template>
  <b-container fluid class="py-4">
    <Header
      :id="$route.params.id"
      :action="$route.params.action"
      @handleDelete="removeDiscountItem($route.params.id)"
      title="折扣"
    />

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12" md="6">
          <b-form-group label="類型">
            <v-select
              :getOptionLabel="option => option.text"
              :reduce="option => option.value"
              v-model="discount.departmentType"
              :disabled="$route.params.action == 'view'"
              :options="departmentTypeOptions"
            >
            </v-select>
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="名稱">
            <b-form-input :disabled="$route.params.action == 'view'" v-model="discount.name" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-card class="mb-4 bg-light border-0">
      <b-button v-if="$route.params.id == 'create'" block variant="primary" @click="createDiscountItem">
        <b-icon class="mr-1" icon="check" />
        <span>儲存</span>
      </b-button>
      <b-button v-else block variant="warning" @click="updateDiscountItem" v-show="$route.params.action == 'edit'">
        <b-icon class="mr-1" icon="check" />
        <span>修改</span>
      </b-button>
    </b-card>
  </b-container>
</template>

<script setup>
import { createDiscount, deleteDiscount, getDiscount, updateDiscount } from '@/api/product/discount';
import Header from '@/components/Header.vue';
import { globalStore, useApiStore } from '@/store/';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router/composables';
import { useRouter } from 'vue-router/composables';

const apiStore = useApiStore();
const router = useRouter();
const route = useRoute();

const { departmentTypeOptions } = globalStore();

const discount = ref({
  name: '',
  departmentType: null,
});

const validateDiscount = () => {
  const { name, departmentType } = discount.value;
  if (!name) {
    apiStore.showMessage('名稱不能為空', 'warning');
    return false;
  }
  if (!departmentType) {
    apiStore.showMessage('類型不能為空', 'warning');
    return false;
  }
  return true;
};

const discountBody = () => {
  const { name, departmentType } = discount.value;
  return {
    name,
    departmentType,
  };
};

const fetchDiscountItem = async id => {
  const result = await apiStore.handleApiCall(() => getDiscount(id), '獲取折扣成功', '獲取折扣失敗');
  discount.value = result;
};

const createDiscountItem = async () => {
  if (!validateDiscount()) return;
  const body = discountBody();
  await apiStore.handleApiCall(() => createDiscount(body), '新增折扣成功', '新增折扣失敗');
  router.push('/discounts');
};

const updateDiscountItem = async () => {
  if (!validateDiscount()) return;
  const body = discountBody();
  await apiStore.handleApiCall(() => updateDiscount(route.params.id, body), '修改折扣成功', '修改折扣失敗');
  router.push('/discounts');
};

const removeDiscountItem = async id => {
  await apiStore.handleApiCall(() => deleteDiscount(id), '刪除折扣成功', '刪除折扣失敗');
  router.push('/discounts');
};

onMounted(async () => {
  if (route.params.id !== 'create') {
    await fetchDiscountItem(route.params.id);
  }
});
</script>
