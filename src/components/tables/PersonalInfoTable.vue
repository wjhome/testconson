<template>
  <b-card class="mb-4 bg-light border-0">
    <div class="d-flex justify-content-between align-items-center w-100 mb-4">
      <h5 class="mb-0">個人資料</h5>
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
      :selectedBranch="selectedBranch"
      @addBranch="addBranch"
      @updateBranch="updateBranch"
      :index="branchIndex"
    />
  </b-card>
</template>

<script setup>
import CompanyBranchModal from '@/components/modals/CompanyBranchModal.vue';
import { useBvModal } from '@/composables/bvModal';
import { ref } from 'vue';
import { useRoute } from 'vue-router/composables';

const route = useRoute();
const props = defineProps({
  items: Array,
});

const emit = defineEmits(['updateBranchs']);
const bvModal = useBvModal();

const selectedBranch = ref({});
const branchIndex = ref(-1);

const fields = [
  { key: 'title', label: '名稱 - 英', thStyle: 'width: 40%' },
  { key: 'title', label: '名稱 - 中', thStyle: 'width: 40%' },
  { key: 'title', label: 'File Number:', thStyle: 'width: 40%' },
  route.params.action !== 'view' ? { key: 'actions', label: '操作', thStyle: 'width: 20%' } : {},
];

const createBranchModal = () => {
  branchIndex.value = -1;
  selectedBranch.value = {};
  bvModal.show('branch-modal');
};

const updateBranchModal = (branch, index) => {
  selectedBranch.value = branch;
  branchIndex.value = index;
  bvModal.show('branch-modal');
};

const addBranch = branch => {
  props.items.push(branch);
  emit('updateBranchs', props.items);
  bvModal.hide('branch-modal');
};

const updateBranch = (branch, index) => {
  props.items[index] = branch;
  emit('updateBranchs', props.items);
  bvModal.hide('branch-modal');
};

const removeBranch = index => {
  props.items.splice(index, 1);
};
</script>
