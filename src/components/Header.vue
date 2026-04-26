<template>
  <div class="mb-4 d-flex justifty-content-center align-items-center w-100">
    <b-button variant="light" @click="$router.go(-1)">&lsaquo;</b-button>
    <div class="d-flex justify-content-between w-100">
      <h4 class="m-2" v-if="id == 'create'">新增{{ title }}</h4>
      <template v-else-if="action == 'edit'">
        <h4 class="m-2">修改{{ title }}</h4>
      </template>
      <h4 class="m-2" v-else>查看{{ title }}詳情</h4>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  id: String,
  action: String,
  title: String,
});

const emit = defineEmits(['handleDelete']);

const handleDelete = () => {
  emit('handleDelete');
};
</script>
