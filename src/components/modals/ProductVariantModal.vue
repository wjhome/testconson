<template>
  <b-modal id="product-variant-modal" size="xl" hide-header hide-footer no-close-on-backdrop no-close-on-esc>
    <div class="mb-4 d-flex align-items-center w-100">
      <b-button variant="light" @click="$bvModal.hide('product-variant-modal')">&lsaquo;</b-button>
      <h4 class="mb-0">{{ index >= 0 ? '修改' : '新增' }}商品變化</h4>
    </div>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12" md="6">
          <b-form-group label="名稱">
            <b-form-input v-model="selectedVariant.name" />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="單價">
            <b-form-input v-model.number="selectedVariant.price" type="number" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>
    <b-button v-if="index >= 0" variant="primary" block @click="updateVariant">
      <b-icon class="mr-1" icon="check" />
      <span>修改</span>
    </b-button>

    <b-button v-else variant="primary" block @click="addVariant">
      <b-icon class="mr-1" icon="check" />
      <span>儲存</span>
    </b-button>
  </b-modal>
</template>

<script setup>
import { useBvModal } from '@/composables/bvModal';

const bvModal = useBvModal();

const props = defineProps({
  selectedVariant: Object,
  index: Number,
});

const emit = defineEmits(['addVariant', 'updateVariant']);

const addVariant = () => {
  emit('addVariant', props.selectedVariant);
  bvModal.hide('product-variant-modal');
};

const updateVariant = () => {
  emit('updateVariant', props.selectedVariant, props.index);
  bvModal.hide('product-variant-modal');
};
</script>
