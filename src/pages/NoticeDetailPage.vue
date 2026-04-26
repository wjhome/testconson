<template>
  <b-container fluid class="py-4">
    <Header :id="$route.params.id" :action="$route.params.action" title="通告" />

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="基本"></CardHeader>

      <b-row>
        <b-col cols="12">
          <b-form-group label="名稱">
            <b-form-input v-model="notice.title" :disabled="$route.params.action == 'view'" />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="詳述">
            <b-form-textarea v-model="notice.content" :disabled="$route.params.action == 'view'" rows="6" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="上傳附件">
        <b-button
          v-if="$route.params.action == 'edit'"
          :variant="updateAttachment ? 'warning' : 'dark'"
          @click="updateAttachment = !updateAttachment"
        >
          <span> {{ updateAttachment ? '重新上傳' : '取消上傳' }} </span>
        </b-button>
      </CardHeader>
      <b-row>
        <b-col cols="12">
          <div v-if="updateAttachment">
            <b-button class="mr-2" variant="primary" size="sm" @click="downloadFile(notice.storageUrl)">
              <b-icon class="mr-1" icon="download" />
              <span> 下載 </span>
            </b-button>
          </div>

          <b-form-group v-else label="附件">
            <b-form-file
              v-model="attachment"
              :state="Boolean(attachment)"
              drop-
              @change="getNoticePath()"
            ></b-form-file>
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-card class="mb-4 bg-light border-0">
      <b-button v-if="$route.params.id == 'create'" block variant="primary" @click="createNoticeItem">
        <b-icon class="mr-1" icon="check" />
        <span>儲存</span>
      </b-button>

      <b-button v-else block variant="warning" @click="updateNoticeItem" v-show="$route.params.action == 'edit'">
        <b-icon class="mr-1" icon="check" />
        <span>修改</span>
      </b-button>
    </b-card>
  </b-container>
</template>

<script setup>
import { createNotice, getNotice, updateNotice } from '@/api/user/notice';
import Header from '@/components/Header.vue';
import { useApiStore } from '@/store/';
import { DateTime } from 'luxon';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router/composables';
import { useRouter } from 'vue-router/composables';

import { storage } from '../firebase';

const apiStore = useApiStore();
const router = useRouter();
const route = useRoute();
const attachment = ref(null);
const notice = ref({
  title: '',
  storageUrl: '',
});
const updateAttachment = ref(false);

const validateNotice = () => {
  const { title, content } = notice.value;
  if (!title) {
    apiStore.showMessage('名稱不能為空', 'warning');
    return false;
  }

  return true;
};

const noticeBody = () => {
  const { title, content, storageUrl } = notice.value;
  return { title, content, storageUrl };
};

const uploadNotice = async () => {
  const storageRef = storage.ref().child(`notices/${attachment.value.name}`);
  try {
    await storageRef.put(attachment.value).then(async snapshot => {
      const downloadUrl = await snapshot.ref.getDownloadURL();
      notice.value.storageUrl = downloadUrl;
    });
  } catch (error) {
    showToast(bvToast, '上傳通告失敗 ' + error, 'danger');
  }
};

const createNoticeItem = async () => {
  if (attachment.value !== null) await uploadNotice();
  if (!validateNotice()) return;
  const body = noticeBody();
  await apiStore.handleApiCall(() => createNotice(body), '新增通告成功', '新增通告失敗');
  router.push('/notices');
};

const updateNoticeItem = async () => {
  if (attachment.value !== null) await uploadNotice();
  if (!validateNotice()) return;
  const body = noticeBody();
  await apiStore.handleApiCall(() => updateNotice(route.params.id, body), '修改通告成功', '修改通告失敗');
  router.push('/notices');
};

const downloadFile = async data => {
  const link = document.createElement('a');
  link.href = data;
  link.target = '_blank';
  link.download = notice.value.title;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const convertStartDate = ctx => {
  if (ctx && ctx.selectedDate) {
    const date = DateTime.local(ctx?.selectedDate).toSQL();
    notice.value.issueDate = date;
  }
};

const fetchNoticeItem = async id => {
  const result = await apiStore.handleApiCall(() => getNotice(id), '獲取通告信息成功', '獲取通告信息失敗');
  notice.value = result;
  if (result.storageUrl) {
    updateAttachment.value = true;
  }
};

onMounted(async () => {
  if (route.params.id !== 'create') {
    await fetchNoticeItem(route.params.id);
  }
});
</script>
