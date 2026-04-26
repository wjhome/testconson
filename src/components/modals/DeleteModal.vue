<template>
  <b-modal id="delete-modal" size="sm" centered :title="title">
    {{ message }}
    <template #modal-footer="{ ok, cancel }">
      <b-button @click="deleteItem" variant="danger">確定</b-button>
      <b-button @click="cancel" variant="secondary">取消</b-button>
    </template>
  </b-modal>
</template>

<script setup>
const props = defineProps({
  itemId: Number,
  title: String,
  message: String,
});

const emit = defineEmits(['deleteItem']);

const deleteItem = () => {
  emit('deleteItem', props.itemId);
};
</script>
