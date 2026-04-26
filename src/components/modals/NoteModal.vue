<template>
  <b-modal id="note-modal" size="xl" hide-header hide-footer no-close-on-backdrop no-close-on-esc>
    <div class="mb-4 d-flex align-items-center w-100">
      <b-button variant="light" @click="$bvModal.hide('note-modal')">&lsaquo;</b-button>
      <h4 class="mb-0">{{ index >= 0 ? '修改' : '新增' }}商品描述</h4>
    </div>

    <b-card class="mb-4">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12">
          <b-form-group label="商品描述">
            <b-form-input v-model="selectedNote.title"></b-form-input>
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-button v-if="index >= 0" variant="primary" block @click="updateNote">
      <b-icon class="mr-1" icon="check" />
      <span>修改</span>
    </b-button>

    <b-button v-else variant="primary" block @click="addNote">
      <b-icon class="mr-1" icon="check" />
      <span>儲存</span>
    </b-button>
  </b-modal>
</template>

<script setup>
const props = defineProps({
  selectedNote: Object,
  index: Number,
});

const emit = defineEmits(['addNote', 'updateNote']);

const addNote = async () => {
  emit('addNote', props.selectedNote);
};

const updateNote = async () => {
  emit('updateNote', props.selectedNote, props.index);
};
</script>
