<template>
  <b-container fluid class="py-4">
    <Header
      :id="$route.params.id"
      :action="$route.params.action"
      @handleDelete="removeNoteItem($route.params.id)"
      title="備註"
    />

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12" md="6">
          <b-form-group label="類型">
            <v-select
              :getOptionLabel="option => option.text"
              :reduce="option => option.value"
              v-model="note.departmentType"
              :disabled="$route.params.action == 'view'"
              :options="departmentTypeOptions"
            >
            </v-select>
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="名稱">
            <b-form-input :disabled="$route.params.action == 'view'" v-model="note.name" />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="標題">
            <b-form-input :disabled="$route.params.action == 'view'" v-model="note.title" />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="備註內容">
            <b-form-textarea :disabled="$route.params.action == 'view'" v-model="note.content" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-card class="mb-4 bg-light border-0">
      <b-button v-if="$route.params.id == 'create'" block variant="primary" @click="createNoteItem">
        <b-icon class="mr-1" icon="check" />
        <span>儲存</span>
      </b-button>
      <b-button v-else block variant="warning" @click="updateNoteItem" v-show="$route.params.action == 'edit'">
        <b-icon class="mr-1" icon="check" />
        <span>修改</span>
      </b-button>
    </b-card>
  </b-container>
</template>

<script setup>
import { createNote, deleteNote, getNote, updateNote } from '@/api/product/note';
import Header from '@/components/Header.vue';
import { globalStore, useApiStore } from '@/store/';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router/composables';
import { useRouter } from 'vue-router/composables';

const apiStore = useApiStore();

const router = useRouter();
const route = useRoute();

const { departmentTypeOptions } = globalStore();

const note = ref({
  name: null,
  title: null,
  content: null,
  departmentType: null,
});

const validateNoteItem = () => {
  const { name, departmentType } = note.value;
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

const noteBody = () => {
  const { name, title, content, departmentType } = note.value;
  return {
    name,
    title,
    content,
    departmentType,
  };
};

const createNoteItem = async () => {
  if (!validateNoteItem()) return;
  const createNoteItemBody = noteBody();
  await apiStore.handleApiCall(() => createNote(createNoteItemBody), '新增附加成功', '新增附加失敗');
  router.push('/notes');
};

const updateNoteItem = async () => {
  if (!validateNoteItem()) return;
  const updateNoteItemBody = noteBody();
  await apiStore.handleApiCall(() => updateNote(route.params.id, updateNoteItemBody), '修改附加成功', '修改附加失敗');
  router.push('/notes');
};

const removeNoteItem = async id => {
  await apiStore.handleApiCall(() => deleteNote(id), '刪除附加成功', '刪除附加失敗');
  router.push('/notes');
};

const fetchNoteItem = async id => {
  const result = await apiStore.handleApiCall(() => getNote(id), '獲取附加成功', '獲取附加失敗');
  note.value = result;
};

onMounted(async () => {
  if (route.params.id !== 'create') {
    await fetchNoteItem(route.params.id);
  }
});
</script>
