<template>
  <b-card class="mb-4 bg-light border-0">
    <div class="d-flex justify-content-between align-items-center w-100 mb-4">
      <h5 class="mb-0">商品描述</h5>
      <b-button v-if="$route.params.action !== 'view'" variant="primary" size="sm" @click="createNoteModal()">
        <b-icon class="mr-1" icon="plus" />
        <span>新增</span>
      </b-button>
    </div>
    <b-table :fields="fields" :items="items">
      <template #cell(actions)="data">
        <b-button class="mr-2" variant="warning" size="sm" @click="updateNoteModal(data.item, data.index)">
          <b-icon class="mr-1" icon="pencil" />
          <span>修改</span>
        </b-button>
        <b-button class="mr-2" variant="danger" size="sm" @click="removeNote(data.index)">
          <b-icon class="mr-1" icon="x" />
          <span>刪除</span>
        </b-button>
      </template>
    </b-table>

    <NoteModal :selectedNote="selectedNote" @addNote="addNote" @updateNote="updateNote" :index="noteIndex" />
  </b-card>
</template>

<script setup>
import NoteModal from '@/components/modals/NoteModal.vue';
import { useBvModal } from '@/composables/bvModal';
import { ref } from 'vue';
import { useRoute } from 'vue-router/composables';

const route = useRoute();
const props = defineProps({
  items: Array,
});

const emit = defineEmits(['updateNotes']);
const bvModal = useBvModal();

const selectedNote = ref({});
const noteIndex = ref(-1);

const fields = [
  { key: 'title', label: '名稱', thStyle: 'width: 40%' },
  route.params.action !== 'view' ? { key: 'actions', label: '操作', thStyle: 'width: 20%' } : {},
];

const createNoteModal = () => {
  noteIndex.value = -1;
  selectedNote.value = {};
  bvModal.show('note-modal');
};

const updateNoteModal = (note, index) => {
  selectedNote.value = note;
  noteIndex.value = index;
  bvModal.show('note-modal');
};

const addNote = note => {
  props.items.push(note);
  emit('updateNotes', props.items);
  bvModal.hide('note-modal');
};

const updateNote = (note, index) => {
  props.items[index] = note;
  emit('updateNotes', props.items);
  bvModal.hide('note-modal');
};

const removeNote = index => {
  props.items.splice(index, 1);
};
</script>
