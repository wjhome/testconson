<template>
  <b-card class="mb-4 bg-light border-0">
    <div class="mb-2 d-flex justify-content-between align-items-center w-100">
      <h5 class="mb-0">備註</h5>
      <b-button :disabled="disabled" variant="primary" size="sm" @click="showModal()">
        <b-icon class="mr-1" icon="plus" />
        <span>新增</span>
      </b-button>
    </div>

    <b-table v-if="items.length > 0" :fields="fields" :items="items">
      <template #cell(actions)="data">
        <b-button
          :disabled="disabled"
          class="mr-2"
          variant="warning"
          size="sm"
          @click="updateQuoteNoteModal(data.item, data.index)"
        >
          <b-icon class="mr-1" icon="pencil" />
          <span>修改</span>
        </b-button>
        <b-button :disabled="disabled" class="mr-2" variant="danger" size="sm" @click="removeQuoteNote(data.index)">
          <b-icon class="mr-1" icon="x" />
          <span>刪除</span>
        </b-button>
      </template>
    </b-table>

    <QuoteNoteModal
      :item="selectedNoteItem"
      :selectedNoteId="selectedNoteItem.noteId"
      :index="noteItemIndex ?? -1"
      @addQuoteNote="addQuoteNote"
      @updateQuoteNote="updateQuoteNote"
    />
  </b-card>
</template>

<script setup>
import QuoteNoteModal from '@/components/modals/QuoteNoteModal.vue';
import { useBvModal } from '@/composables/bvModal';
import { ref } from 'vue';

const props = defineProps({
  items: Array,
  invoice: Object,
  disabled: Boolean,
});

const emit = defineEmits(['updateQuoteNotes']);

const bvModal = useBvModal();

const fields = [
  { key: 'title', label: '標題', thStyle: 'width: 20%' },
  { key: 'content', label: '內容', thStyle: 'width: 60%' },
  { key: 'actions', label: '操作', thStyle: 'width: 20%' },
];

const showModal = () => {
  bvModal.show('quote-note-modal');
};
const selectedNoteItem = ref({
  noteId: 0,
  title: '',
  content: '',
});

const noteItemIndex = ref(-1);

const updateQuoteNoteModal = (quoteNote, index) => {
  selectedNoteItem.value = quoteNote;
  noteItemIndex.value = index;
  bvModal.show('quote-note-modal');
};

const addQuoteNote = quoteNote => {
  props.items.push(quoteNote);
  bvModal.hide('quote-note-modal');
  selectedNoteItem.value = {};
  noteItemIndex.value = -1;
  emit('updateQuoteNotes', props.items);
};

const updateQuoteNote = (quoteNote, index) => {
  props.items[index] = quoteNote;
  bvModal.hide('quote-note-modal');
  selectedNoteItem.value = {};
  noteItemIndex.value = -1;
  emit('updateQuoteNotes', props.items);
};

const removeQuoteNote = index => {
  props.items.splice(index, 1);
  emit('updateQuoteNotes', props.items);
};
</script>
