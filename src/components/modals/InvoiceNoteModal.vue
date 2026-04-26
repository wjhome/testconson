<template>
  <b-modal id="invoice-note-modal" size="xl" hide-header hide-footer no-close-on-backdrop no-close-on-esc>
    <div class="mb-4 d-flex align-items-center w-100">
      <b-button variant="light" @click="$bvModal.hide('invoice-note-modal')">&lsaquo;</b-button>
      <h4 class="mb-0">{{ index >= 0 ? '修改' : '新增' }}備註</h4>
    </div>

    <b-card class="mb-4">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12">
          <b-form-group label="備註">
            <v-select
              :getOptionLabel="option => option.text"
              :disabled="$route.params.action == 'view'"
              :reduce="option => option.noteId"
              v-model="selectedNoteId"
              :options="noteOptions"
              @input="changeNote"
            />
          </b-form-group>
        </b-col>

        <b-col cols="12">
          <b-form-group label="標題">
            <b-form-input v-model="item.title" />
          </b-form-group>
        </b-col>

        <b-col cols="12">
          <b-form-group label="內容">
            <b-form-textarea v-model="item.content" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-button v-if="index >= 0" variant="primary" block @click="updateInvoiceNote">
      <b-icon class="mr-1" icon="check" />
      <span>修改</span>
    </b-button>

    <b-button v-else variant="primary" block @click="addInvoiceNote">
      <b-icon class="mr-1" icon="check" />
      <span>儲存</span>
    </b-button>
  </b-modal>
</template>

<script setup>
import { listNotes } from '@/api/product/note';
import { useBvModal } from '@/composables/bvModal';
import { onMounted, ref } from 'vue';

const bvModal = useBvModal();

const props = defineProps({
  item: Object,
  index: Number,
  selectedNoteId: Number,
});
const notes = ref([]);
const noteOptions = ref([]);

const changeNote = noteId => {
  const note = notes.value.find(item => item.id === noteId);
  props.item.noteId = note.id;
  props.item.title = note.title;
  props.item.content = note.content;
};

const emit = defineEmits(['addInvoiceNote', 'updateInvoiceNote']);

const addInvoiceNote = async () => {
  emit('addInvoiceNote', props.item);
};

const updateInvoiceNote = async () => {
  emit('updateInvoiceNote', props.item, props.index);
};

const resetLine = () => {
  bvModal.hide('invoice-note-modal');
};

onMounted(async () => {
  const result = await listNotes();
  notes.value = result.records;

  noteOptions.value = result.records.map(item => ({
    noteId: item.id,
    text: item.name,
  }));
});
</script>
