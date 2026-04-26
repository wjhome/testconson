<template>
  <b-container fluid class="py-4">
    <Header :id="$route.params.id" :action="$route.params.action" title="檔案" />

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="基本"></CardHeader>

      <b-row>
        <b-col cols="12" md="6">
          <b-form-group label="日期">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              @context="convertStartDate"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="名稱">
            <b-form-input v-model="file.label" />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="描述">
            <b-form-input v-model="file.description" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="檔案"></CardHeader>
      <h2 class="content-heading border-bottom mb-4 pb-2"></h2>
      <b-row>
        <!-- Styled -->
        <b-form-file v-model="selectedFile" :state="Boolean(selectedFile)" drop- @change="getFilePath()"></b-form-file>
      </b-row>
      <b-row>
        <b-col>
          <img v-if="!selectedImage" class="object-cover w-screen h-auto max-h-56" :src="file.storageUrl" />
          <img class="object-cover w-screen h-auto max-h-56" :src="selectedImage" />
        </b-col>
      </b-row>
    </b-card>

    <b-card class="mb-4 bg-light border-0">
      <b-button v-if="$route.params.id == 'create'" block variant="primary" @click="createFileItem">
        <b-icon class="mr-1" icon="check" />
        <span>儲存</span>
      </b-button>
      <b-button v-else block variant="warning" @click="updateFileItem" v-show="$route.params.action == 'edit'">
        <b-icon class="mr-1" icon="check" />
        <span>修改</span>
      </b-button>
    </b-card>
  </b-container>
</template>

<script setup>
import { createFile, getFile, updateFile } from '@/api/file';
import Header from '@/components/Header.vue';
import { showToast, useBvToast } from '@/composables/bvToast';
import { useApiStore } from '@/store/';
import { DateTime } from 'luxon';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router/composables';
import { useRouter } from 'vue-router/composables';

import { storage } from '../firebase';

const apiStore = useApiStore();
const router = useRouter();
const route = useRoute();
const bvToast = useBvToast();

const selectedFile = ref();
const file = ref({});

const uploadFile = async () => {
  const storageRef = storage.ref().child(`files/${selectedFile.value.name}`);
  try {
    await storageRef.put(selectedFile.value).then(async snapshot => {
      const downloadUrl = await snapshot.ref.getDownloadURL();
      file.value.storageUrl = downloadUrl;
    });
  } catch (error) {
    showToast(bvToast, '上傳檔案失敗 ' + error, 'danger');
  }
};

const createFileItem = async () => {
  await uploadFile();
  const createFileBody = {
    issueDate: file.value.issueDate,
    label: file.value.label,
    description: file.value.description,
    storageUrl: file.value.storageUrl,
    fileName: selectedFile.value.name,
  };
  await apiStore.handleApiCall(() => createFile(createFileBody), '新增檔案成功', '新增檔案失敗');
  router.push('/files');
};

const updateFileItem = async () => {
  if (!file.value.name) {
    showToast(bvToast, '名稱不能為空', 'warning');
    return;
  }
  const updateFileItemBody = {
    name: file.value.name,
    items: file.value.items.map(item => {
      return {
        id: item.id,
        name: item.name,
      };
    }),
  };
  await apiStore.handleApiCall(() => updateFile(route.params.id, updateFileItemBody), '修改檔案成功', '修改檔案失敗');
  router.push('/files');
};

// const convertStartDate = ctx => {
//   if (ctx && ctx.selectedDate) {
//     const date = DateTime.local(ctx?.selectedDate).toSQL();
//     file.value.issueDate = date;
//   }
// };
const convertStartDate = ctx => {
  if (ctx && ctx.selectedDate) {
    // 只取 年-月-日，去掉时间、时区、星期
    // const date = ctx.selectedFormatted;
    let date = ctx.selectedYMD;
    // const date = DateTime.fromISO(ctx.selectedDate).toFormat('yyyy-MM-dd');
    file.value.issueDate = date;
  }
};

const fetchFileItem = async id => {
  const result = await apiStore.handleApiCall(() => getFile(id), '獲取檔案成功', '獲取檔案失敗');
  file.value = result;
};

onMounted(async () => {
  if (route.params.id !== 'create') {
    await fetchFileItem(route.params.id);
  }
});
</script>
