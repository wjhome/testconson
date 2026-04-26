<template>
  <b-modal
    id="company-structure-modal"
    size="xl"
    hide-header
    hide-footer
    no-close-on-backdrop
    no-close-on-esc
    @show="fetchContacts"
  >
    <div class="mb-4 d-flex justify-content-between align-items-center w-100">
      <div class="d-flex">
        <b-button variant="light" @click="$bvModal.hide('company-structure-modal')">&lsaquo;</b-button>
        <h4 class="mb-0">加入公司架構</h4>
      </div>

      <b-button variant="primary" @click="addStructureDetail">
        <b-icon class="mr-1" icon="plus" />
        <span>創建</span>
      </b-button>
    </div>

    <b-card class="mb-4 bg-light">
      <CardHeader title="搜尋"></CardHeader>
      <b-form-group label="關鍵字">
        <b-form-input v-model="filter" />
      </b-form-group>
    </b-card>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="聯絡"></CardHeader>

      <b-table
        :sort-by.sync="sortBy"
        :sort-desc.sync="sortDesc"
        :fields="fields"
        :items="items"
        :current-page="currentPage"
        :per-page="perPage"
        :filter="filter"
        sort-icon-left
        striped
      >
        <template #cell(actions)="data">
          <b-button class="mr-2" variant="dark" size="sm" @click="showContactDetail(data.item.id)">
            <b-icon icon="eye"></b-icon>
            <span>查看</span>
          </b-button>
          <b-button class="mr-2" variant="primary" size="sm" @click="pushStructureDetail(data.item)">
            <b-icon icon="plus"></b-icon>
            <span>加入</span>
          </b-button>
        </template>
      </b-table>
    </b-card>

    <b-modal
      id="contact-modal"
      size="xl"
      hide-footer
      hide-header
      no-close-on-backdrop
      no-close-on-esc
      @hidden="resetModalState"
    >
      <ContactDetailPage
        :contactId="contactId"
        :action="action"
        @updateContactDetail="updateContactDetail"
      ></ContactDetailPage>
    </b-modal>
  </b-modal>
</template>

<script setup>
import { listContacts } from '@/api/contact';
import { useBvModal } from '@/composables/bvModal';
import ContactDetailPage from '@/pages/ContactDetailPage.vue';
import { useApiStore } from '@/store/';
import { onMounted, ref } from 'vue';

const bvModal = useBvModal();
const action = ref('');
const contactId = ref(0);

const emit = defineEmits(['addContact']);

const apiStore = useApiStore();
const currentPage = ref(1);
const perPage = ref(5);
const rows = ref(1);

const sortBy = ref('nameZh');
const sortDesc = ref(true);

const filter = ref();

const fields = [
  { key: 'nameZh', label: '中文名稱', thStyle: 'width: 20%' },
  { key: 'nameEn', label: '英文名稱', thStyle: 'width: 20%' },
  { key: 'phoneNumber', label: '電話', thStyle: 'width: 10%' },
  { key: 'emailAddress', label: '電郵', thStyle: 'width: 20%' },
  { key: 'idCard', label: '身份證號碼', thStyle: 'width: 10%' },
  { key: 'actions', label: '操作', thStyle: 'width: 30%' },
];
const items = ref();

const fetchContacts = async () => {
  const result = await apiStore.handleApiCall(
    listContacts
    // '取得聯絡列表成功', '取得聯絡列表失敗'
  );
  currentPage.value = result.page;
  perPage.value = result.limit;
  rows.value = result.totalItemCount;
  items.value = result.records;
};

const pushStructureDetail = item => {
  item = {
    ...item,
    extra: {
      titles: [],
      contacts: [],
    },
  };
  emit('addStructure', item);
};

const resetModalState = () => {
  contactId.value = 0;
  action.value = '';
  bvModal.hide('contact-modal');
};

const addStructureDetail = () => {
  contactId.value = 0;
  action.value = 'create';
  bvModal.show('contact-modal');
};

const showContactDetail = id => {
  contactId.value = id;
  action.value = 'view';
  bvModal.show('contact-modal');
};

const updateContactDetail = () => {
  contactId.value = 0;
  action.value = '';
  bvModal.hide('contact-modal');
  fetchContacts();
};

onMounted(fetchContacts);
</script>
