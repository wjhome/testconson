<template>
  <b-modal id="company-branch-modal" size="xl" hide-header hide-footer no-close-on-backdrop no-close-on-esc>
    <div class="mb-4 d-flex align-items-center w-100">
      <b-button variant="light" @click="cancelModal">&lsaquo;</b-button>
      <h4 class="mb-0">{{ index >= 0 ? '修改' : '新增' }}分行</h4>
    </div>
    <b-card class="mb-4">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12">
          <b-form-group label="類別">
            <v-select v-model="item.category" :options="companyBranchCategoryOptions"></v-select>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="分行中文名">
            <b-form-input v-model="item.nameZh"></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="分行英文名">
            <b-form-input v-model="item.nameEn"></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="File Number">
            <b-form-input v-model="item.fileNumber"></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="商業登記證號碼">
            <b-form-input v-model="item.brNumber"></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="備註">
            <b-form-input v-model="item.remarks"></b-form-input>
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-button v-if="index >= 0" variant="primary" block @click="updateCompanyBranch">
      <b-icon class="mr-1" icon="check" />
      <span>修改</span>
    </b-button>

    <b-button v-else variant="primary" block @click="addCompanyBranch">
      <b-icon class="mr-1" icon="check" />
      <span>儲存</span>
    </b-button>
  </b-modal>
</template>

<script setup>
import { useBvModal } from '@/composables/bvModal';
import { globalStore } from '@/store/';

const bvModal = useBvModal();
const { companyBranchCategoryOptions } = globalStore();

const props = defineProps({
  item: Object,
  index: Number,
});

const emit = defineEmits(['addCompanyBranch', 'updateCompanyBranch']);

const cancelModal = async () => {
  bvModal.hide('company-branch-modal');
};

const addCompanyBranch = async () => {
  emit('addCompanyBranch', props.item);
};

const updateCompanyBranch = async () => {
  emit('updateCompanyBranch', props.item, props.index);
};
</script>
