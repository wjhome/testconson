<template>
  <b-modal id="company-log-modal" size="xl" hide-header hide-footer no-close-on-backdrop no-close-on-esc>
    <div class="mb-4 d-flex align-items-center w-100">
      <b-button variant="light" @click="cancelModal">&lsaquo;</b-button>
      <h4 class="mb-0">{{ index >= 0 ? '修改' : '新增' }}公司更改紀錄</h4>
    </div>
    <b-card class="mb-4">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12">
          <b-form-group label="類別">
            <v-select v-model="item.category" :options="companyLogCategoryOptions"></v-select>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="舊資料">
            <b-form-input v-model="item.content"></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="備註">
            <b-form-input v-model="item.remarks"></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="更改日期">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              v-model="item.issueDate"
            ></b-form-datepicker>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="處理人">
            <b-form-input v-model="item.handledBy"></b-form-input>
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-button v-if="index >= 0" variant="primary" block @click="updateCompanyLog">
      <b-icon class="mr-1" icon="check" />
      <span>修改</span>
    </b-button>

    <b-button v-else variant="primary" block @click="addCompanyLog">
      <b-icon class="mr-1" icon="check" />
      <span>儲存</span>
    </b-button>
  </b-modal>
</template>

<script setup>
import { useBvModal } from '@/composables/bvModal';
import { globalStore } from '@/store/';

const bvModal = useBvModal();
const { companyLogCategoryOptions } = globalStore();

const props = defineProps({
  item: Object,
  index: Number,
});

const cancelModal = async () => {
  bvModal.hide('company-log-modal');
};

const emit = defineEmits(['addCompanyLog', 'updateCompanyLog']);

const addCompanyLog = async () => {
  emit('addCompanyLog', props.item);
};

const updateCompanyLog = async () => {
  emit('updateCompanyLog', props.item, props.index);
};
</script>
