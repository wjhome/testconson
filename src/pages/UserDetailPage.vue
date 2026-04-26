<template>
  <b-container fluid class="py-4">
    <Header :id="$route.params.id" :action="$route.params.action" title="用戶" />

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="6">
          <b-form-group label="姓氏">
            <b-form-input v-model="user.lastName" />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="名字">
            <b-form-input v-model="user.firstName" />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="電郵地址">
            <b-form-input v-model="user.email" type="email" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-card v-if="$route.params.action !== 'view'" class="mb-4 bg-light border-0">
      <div class="d-flex justify-content-between align-items-center w-100">
        <h5 class="mb-2">認證</h5>
        <b-button v-if="$route.params.id !== 'create'" @click="isEditPassword = !isEditPassword"
          >{{ !isEditPassword ? '顯示' : '取消' }}修改密碼</b-button
        >
      </div>
      <b-row v-if="isEditPassword">
        <b-col cols="12" md="6">
          <b-form-group label="密碼">
            <b-form-input v-model="userPassword" type="password" />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="確認密碼">
            <b-form-input v-model="repeatPassword" type="password" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="角色"> </CardHeader>

      <b-row>
        <b-col cols="12" md="6">
          <b-form-group label="角色">
            <b-form-select v-model="user.roleId" :options="roleOptions" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>
    <b-button v-if="$route.params.id == 'create'" block variant="primary" @click="createUserItem">
      <b-icon class="mr-1" icon="check" />
      <span>儲存</span>
    </b-button>
    <b-button v-else variant="warning" block @click="updateUserItem" v-show="$route.params.action == 'edit'">
      <b-icon class="mr-1" icon="check" />
      <span>修改</span>
    </b-button>
  </b-container>
</template>

<script setup>
import { createUser, getUser, updateUser } from '@/api/user/';
import { listRoles } from '@/api/user/role';
import Header from '@/components/Header.vue';
import { useBvToast } from '@/composables/bvToast';
import { useApiStore } from '@/store/';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router/composables';
import { useRouter } from 'vue-router/composables';

const apiStore = useApiStore();
const router = useRouter();
const route = useRoute();
const bvToast = useBvToast();
const user = ref({
  lastName: '',
  firstName: '',
  email: '',
  password: '',
  roleId: 0,
});
const isEditPassword = ref(route.params.id === 'create' ? true : false);
const userPassword = ref();
const repeatPassword = ref();
const roleOptions = ref();

const validateUser = () => {
  if (isEditPassword.value) {
    if (!userPassword.value || !repeatPassword.value) {
      apiStore.showMessage('密碼不能為空', 'warning');
      return false;
    }
    if (userPassword.value !== repeatPassword.value) {
      apiStore.showMessage('密碼不一致', 'warning');
      return false;
    }
  }
};
const userBody = () => {
  return {
    roleId: user.value.roleId,
    lastName: user.value.lastName,
    firstName: user.value.firstName,
    email: user.value.email,
    password: userPassword.value,
  };
};

const createUserItem = async () => {
  if (validateUser()) return;

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!user.value.email) {
    apiStore.showMessage('請輸入電郵地址', 'warning');
    return false;
  }

  if (!emailRegex.test(user.value.email)) {
    apiStore.showMessage('請輸入有效的電郵地址（例如：example@domain.com）', 'warning');
    return false;
  }

  const body = userBody();
  await apiStore.handleApiCall(() => createUser(body), '新增用戶成功', '新增用戶失敗');
  router.push('/users');
};

const updateUserItem = async () => {
  if (validateUser()) return;

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!user.value.email) {
    apiStore.showMessage('請輸入電郵地址', 'warning');
    return false;
  }
  if (!emailRegex.test(user.value.email)) {
    apiStore.showMessage('請輸入有效的電郵地址（例如：example@domain.com）', 'warning');
    return false;
  }
  let updateUserBody = {
    roleId: user.value.roleId,
    lastName: user.value.lastName,
    firstName: user.value.firstName,
    email: user.value.email,
  };
  if (isEditPassword.value) {
    updateUserBody = {
      ...updateUserBody,
      password: userPassword.value,
    };
  }

  await apiStore.handleApiCall(() => updateUser(user.value.id, updateUserBody), '修改用戶成功', '修改用戶失敗');
  router.push('/users');
};

const fetchRoles = async () => {
  const result = await apiStore.handleApiCall(() => listRoles(), '獲取角色列表成功', '獲取角色列表失敗');
  roleOptions.value = [
    { text: '請選擇角色', value: null, disabled: true },
    ...result.records.map(role => ({
      text: role.name,
      value: role.id,
    })),
  ];
};

const fetchUserItem = async id => {
  const result = await apiStore.handleApiCall(() => getUser(id), '獲取用戶信息成功', '獲取用戶信息失敗');
  user.value = result;
};

onMounted(async () => {
  await fetchRoles();
  if (route.params.id !== 'create') {
    await fetchUserItem(route.params.id);
  }
});
</script>
