<template>
  <b-modal id="journal-item-modal" size="xl" hide-header hide-footer no-close-on-backdrop no-close-on-esc>
    <div class="mb-4 d-flex align-items-center w-100">
      <b-button variant="light" @click="$bvModal.hide('journal-item-modal')">&lsaquo;</b-button>
      <h4 class="mb-0">新增交易按金項目</h4>
    </div>

    <b-card class="mb-4">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12">
          <b-form-group label="Branch">
            <v-select v-model="item.branch" :options="['SS', 'LCK', 'KT', 'TW', 'WC', 'TST', 'MK']"></v-select>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="Date">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              v-model="item.issueDate"
            />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="Type">
            <v-select
              v-model="item.type"
              :options="[
                'Deposit',
                '轉寄',
                '收件',
                '拆信/ Scanning',
                'Copy/Print/Fax',
                'Small Room',
                'Large Room',
                'Other',
              ]"
            ></v-select>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="Description">
            <b-form-input v-model="item.description" />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="Deposit">
            <b-form-input v-model.number="item.deposit" type="number" />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="Expense">
            <b-form-input v-model.number="item.expense" type="number" />
          </b-form-group>
        </b-col>
        <!-- <b-col cols="4">
          <b-form-group label="Balance">
            <b-form-input v-model.number="item.balance" type="number" />
          </b-form-group>
        </b-col> -->
        <b-col cols="12">
          <b-form-group label="Handled By">
            <b-form-textarea v-model="item.handledBy" />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="Remarks">
            <b-form-textarea v-model="item.remarks" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-button variant="primary" block @click="item.id ? editJournalItem() : addJournalItem()">
      <b-icon class="mr-1" icon="check" />
      <span>儲存</span>
    </b-button>
  </b-modal>
</template>

<script setup>
import { createJournalItem, updateJournalItem } from '@/api/journal/journalItem';
import { useBvModal } from '@/composables/bvModal';
import { DateTime } from 'luxon';
import { useRoute } from 'vue-router/composables';

const route = useRoute();
const bvModal = useBvModal();
const props = defineProps({
  item: Object,
  index: Number,
  journalId: Number,
});
const emit = defineEmits(['addJournalItem', 'updateJournalItem']);
const addJournalItem = async () => {
  const journalItemBody = {
    ...props.item,
    journalId: props.journalId,
  };
  const result = await createJournalItem(journalItemBody);
  emit('addJournalItem');
};

const editJournalItem = async () => {
  const updateJournalItemBody = props.item;

  await updateJournalItem(props.item.id, updateJournalItemBody);
  emit('updateJournalItem');
};

const convertIssueDate = ctx => {
  if (ctx && ctx.selectedDate) {
    const date = DateTime.local(ctx?.selectedDate).toSQL();
    props.item.issueDate = date;
  }
};
</script>
