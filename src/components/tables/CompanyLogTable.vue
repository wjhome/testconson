<template>
  <b-card class="mb-4 bg-light border-0">
    <div class="d-flex justify-content-between align-items-center w-100 mb-4">
      <h5 class="mb-0">公司更改記錄</h5>
      <b-button v-if="$route.params.action !== 'view'" variant="primary" size="sm" @click="createLogModal()">
        <b-icon class="mr-1" icon="plus" />
        <span>新增</span>
      </b-button>
    </div>
    <b-table :fields="fields" :items="items">
      <template #cell(actions)="data">
        <b-button
          v-if="!disabled"
          class="mr-2"
          variant="primary"
          size="sm"
          @click="updateLogModal(data.item, data.index)"
        >
          <b-icon class="mr-1" icon="pencil" />
          <span>修改</span>
        </b-button>
        <b-button class="mr-2" variant="danger" size="sm" @click="removeLog(data.index)">
          <b-icon class="mr-1" icon="x" />
          <span>刪除</span>
        </b-button>
      </template>
    </b-table>

    <CompanyLogModal
      :item="selectedLog"
      @addCompanyLog="addCompanyLog"
      @updateCompanyLog="updateCompanyLog"
      :index="logIndex ?? -1"
    />
  </b-card>
</template>

<script setup>
import CompanyLogModal from '@/components/modals/CompanyLogModal.vue';
import { useBvModal } from '@/composables/bvModal';
import { ref } from 'vue';

const props = defineProps({
  items: Array,
  disabled: Boolean,
});

const emit = defineEmits(['updateLoges']);

const bvModal = useBvModal();

const fields = [
  { key: 'category', label: '類別', thStyle: 'width: 20%' },
  { key: 'content', label: '舊資料', thStyle: 'width: 20%' },
  { key: 'remarks', label: '備註', thStyle: '20%' },
  { key: 'issueDate', label: '更改日期', thStyle: '20%' },
  { key: 'handledBy', label: '處理人', thStyle: '20%' },
  { key: 'actions', label: '操作', thStyle: 'width: 20%' },
];

const selectedLog = ref({
  category: '',
  content: '',
  remarks: '',
  issueDate: '',
  handledBy: '',
});

const logIndex = ref(-1);

const createLogModal = () => {
  logIndex.value = -1;
  selectedLog.value = {};
  bvModal.show('company-log-modal');
};

const updateLogModal = (log, index) => {
  selectedLog.value = log;
  logIndex.value = index;
  bvModal.show('company-log-modal');
};

const addCompanyLog = log => {
  (props.items || (props.items = [])).push(log);
  bvModal.hide('company-log-modal');
  selectedLog.value = {};
  emit('updateLoges', props.items);
};

const updateCompanyLog = (log, index) => {
  props.items[index] = log;
  bvModal.hide('company-log-modal');
  selectedLog.value = {};
  logIndex.value = -1;
  emit('updateLoges', props.items);
};

const removeLog = index => {
  props.items.splice(index, 1);
  emit('updateLoges', props.items);
};
</script>
