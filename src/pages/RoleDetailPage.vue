<template>
  <b-container fluid class="py-4">
    <Header :id="$route.params.id" :action="$route.params.action" title="角色" />
    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12">
          <b-form-group label="名稱">
            <b-form-input :disabled="$route.params.action == 'view'" v-model="role.name" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="權限"></CardHeader>
      <b-row v-for="(policy, key) in role.policy" :key="key">
        <b-col cols="12">
          <b-form-group :label="policyMap.find(p => p.value === key)?.text">
            <b-form-checkbox :checked="policy.enable" disabled> {{ policy.enable ? '啟用' : '停用' }}</b-form-checkbox>
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-button v-if="$route.params.id == 'create'" block variant="primary" @click="createRoleItem">
      <b-icon class="mr-1" icon="check" />
      <span>儲存</span>
    </b-button>
    <b-button v-else variant="warning" block @click="updateRoleItem" v-show="$route.params.action == 'edit'">
      <b-icon class="mr-1" icon="check" />
      <span>修改</span>
    </b-button>
  </b-container>
</template>

<script setup>
import { createRole, getRole, updateRole } from '@/api/user/role';
import Header from '@/components/Header.vue';
import { useApiStore } from '@/store/';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router/composables';
import { useRouter } from 'vue-router/composables';

const apiStore = useApiStore();
const router = useRouter();
const route = useRoute();
const role = ref({
  name: '',
});
const policyMap = ref([
  { value: 'user', text: '用戶' },
  { value: 'role', text: '角色' },
  { value: 'category', text: '類別' },
  { value: 'product', text: '產品' },
  { value: 'order', text: '訂單' },
  { value: 'invoice', text: '發票' },
  { value: 'report', text: '報表' },
  { value: 'setting', text: '設定' },
]);

const validateRole = () => {
  const { name } = role.value;
  if (!role.value.name) {
    apiStore.showMessage('名稱不能為空', 'warning');
    return false;
  }
  return true;
};

const roleBody = () => {
  const { name } = role.value;
  return {
    name,
  };
};

const createRoleItem = async () => {
  if (!validateRole()) return;
  const body = roleBody();
  await apiStore.handleApiCall(() => createRole(body), '新增角色成功', '新增角色失敗');
  router.push('/roles');
};

const updateRoleItem = async () => {
  if (!validateRole()) return;
  const body = roleBody();
  await apiStore.handleApiCall(() => updateRole(route.params.id, body), '修改角色成功', '修改角色失敗');
  router.push('/roles');
};

const removeRoleItem = async id => {
  await apiStore.handleApiCall(() => deleteRole(id), '刪除成功', '刪除失敗');
  router.push('/roles');
};

const fetchRoleItem = async id => {
  const result = await apiStore.handleApiCall(() => getRole(id), '獲取角色信息成功', '獲取角色信息失敗');
  role.value = result;
};

onMounted(async () => {
  if (route.params.id !== 'create') {
    await fetchRoleItem(route.params.id);
  }
});
</script>
