<template>
  <b-modal id="version-modal" size="xl" hide-header hide-footer no-close-on-backdrop no-close-on-esc>
    <div class="mb-4 d-flex align-items-center w-100">
      <b-button variant="light" @click="$bvModal.hide('version-modal')">&lsaquo;</b-button>
      <h4 class="mb-0">輸入版本號</h4>
    </div>

    <b-card class="mb-4">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12">
          <b-form-group label="版本號">
            <b-form-input v-model="item.versionNumber"></b-form-input>
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-button variant="primary" block @click="addVersion">
      <b-icon class="mr-1" icon="check" />
      <span>確認</span>
    </b-button>
  </b-modal>
</template>

<script setup>
import { versionInvoice } from '@/api/receipt/invoice';
import { useBvModal } from '@/composables/bvModal';
import { useApiStore } from '@/store/';

const apiStore = useApiStore();
const bvModal = useBvModal();
const emit = defineEmits(['versionAdded']);
const props = defineProps({
  item: {
    type: Object,
    default: () => ({}),
  },
});

const addVersion = async () => {
  const body = {
    versionNumber: props.item.versionNumber,
  };
  await apiStore.handleApiCall(() => versionInvoice(props.item.id, body), '版本號新增成功', '版本號新增失敗');
  bvModal.hide('version-modal');

  emit('versionAdded');
};
</script>
