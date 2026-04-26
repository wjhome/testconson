<template>
  <b-card class="mb-4 bg-light border-0">
    <div class="d-flex justify-content-between align-items-center w-100 mb-4">
      <h5 class="mb-0">分行/總行公司</h5>
      <b-button v-if="$route.params.action !== 'view'" variant="primary" size="sm" @click="createBranchModal()">
        <b-icon class="mr-1" icon="plus" />
        <span>新增</span>
      </b-button>
    </div>
    <b-table :fields="fields" :items="items">
      <template #cell(actions)="data">
        <b-button class="mr-2" variant="warning" size="sm" @click="updateBranchModal(data.item, data.index)">
          <b-icon class="mr-1" icon="pencil" />
          <span>修改</span>
        </b-button>
        <b-button class="mr-2" variant="danger" size="sm" @click="removeBranch(data.index)">
          <b-icon class="mr-1" icon="x" />
          <span>刪除</span>
        </b-button>
      </template>
    </b-table>

    <CompanyBranchModal
      :item="selectedBranch"
      @addCompanyBranch="addCompanyBranch"
      @updateCompanyBranch="updateCompanyBranch"
      :index="branchIndex ?? -1"
    />
  </b-card>
</template>

<script setup>
import CompanyBranchModal from '@/components/modals/CompanyBranchModal.vue';
import { useBvModal } from '@/composables/bvModal';
import { ref } from 'vue';

const props = defineProps({
  items: Array,
  disabled: Boolean,
});

const emit = defineEmits(['updateBranches']);

const bvModal = useBvModal();

const fields = [
  { key: 'nameZh', label: '中文名稱', thStyle: 'width: 20%' },
  { key: 'nameEn', label: '英文名稱', thStyle: 'width: 20%' },
  { key: 'fileNumber', label: 'File Number:', thStyle: '20%' },
  { key: 'remarks', label: '備註', thStyle: '20%' },
  { key: 'category', label: '分類', thStyle: '20%' },
  { key: 'brNumber', label: '商業登記證號碼', thStyle: '20%' },
  { key: 'actions', label: '操作', thStyle: 'width: 20%' },
];

const selectedBranch = ref({
  nameZh: '',
  nameEn: '',
  fileNumber: '',
  remarks: '',
  category: '',
  brNumber: '',
});

const branchIndex = ref(-1);

const createBranchModal = () => {
  branchIndex.value = -1;
  selectedBranch.value = {};
  bvModal.show('company-branch-modal');
};

const updateBranchModal = (branch, index) => {
  selectedBranch.value = branch;
  branchIndex.value = index;
  bvModal.show('company-branch-modal');
};

const addCompanyBranch = branch => {
  (props.items || (props.items = [])).push(branch);
  bvModal.hide('company-branch-modal');
  selectedBranch.value = {};
  emit('updateBranches', props.items);
};

const updateCompanyBranch = (branch, index) => {
  props.items[index] = branch;
  bvModal.hide('company-branch-modal');
  selectedBranch.value = {};
  branchIndex.value = -1;
  emit('updateBranches', props.items);
};

const removeBranch = index => {
  props.items.splice(index, 1);
  emit('updateBranches', props.items);
};
</script>
