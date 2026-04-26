<template>
  <b-card class="mb-4 bg-light border-0">
    <div class="d-flex justify-content-between align-items-center w-100 mb-4">
      <h5 class="mb-0">商品變化</h5>
      <b-button v-if="$route.params.action !== 'view'" variant="primary" size="sm" @click="createVariantModal()">
        <b-icon class="mr-1" icon="plus" />
        <span>新增</span>
      </b-button>
    </div>

    <b-table :fields="fields" :items="items">
      <template #cell(price)="data">
        <span>${{ data.value.toFixed(2) }}</span>
      </template>
      <template #cell(actions)="data">
        <b-button class="mr-2" variant="warning" size="sm" @click="updateVariantModal(data.item, data.index)">
          <b-icon class="mr-1" icon="pencil" />
          <span>修改</span>
        </b-button>
        <b-button class="mr-2" variant="danger" size="sm" @click="removeVariant(data.index)">
          <b-icon class="mr-1" icon="x" />
          <span>刪除</span>
        </b-button>
      </template>
    </b-table>

    <ProductVariantModal
      :selectedVariant="selectedVariant"
      @addVariant="addVariant"
      @updateVariant="updateVariant"
      :index="variantIndex"
    />
  </b-card>
</template>

<script setup>
import ProductVariantModal from '@/components/modals/ProductVariantModal.vue';
import { useBvModal } from '@/composables/bvModal';
import { ref } from 'vue';
import { useRoute } from 'vue-router/composables';

const route = useRoute();
const props = defineProps({
  items: Array,
});

const emit = defineEmits(['updateVariants']);
const bvModal = useBvModal();

const selectedVariant = ref({});
const variantIndex = ref(-1);

const fields = [
  { key: 'name', label: '名稱', thStyle: 'width: 40%' },
  { key: 'price', label: '單價', thStyle: 'width: 40%' },
  route.params.action !== 'view' ? { key: 'actions', label: '操作', thStyle: 'width: 20%' } : {},
];

const createVariantModal = () => {
  variantIndex.value = -1;
  selectedVariant.value = { name: '', price: 0 };
  bvModal.show('product-variant-modal');
};

const updateVariantModal = (variant, index) => {
  selectedVariant.value = variant;
  variantIndex.value = index;
  bvModal.show('product-variant-modal');
};

const addVariant = variant => {
  props.items.push(variant);
  emit('updateVariants', props.items);
  bvModal.hide('product-variant-modal');
};

const updateVariant = (variant, index) => {
  props.items[index] = variant;
  emit('updateVariants', props.items);
  bvModal.hide('product-variant-modal');
};

const removeVariant = index => {
  props.items.splice(index, 1);
};
</script>
