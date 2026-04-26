<template>
  <b-container fluid class="py-4">
    <Header
      v-if="action == ''"
      :id="$route.params.id"
      :action="$route.params.action"
      title="聯絡"
      @handleDelete="removeContactItem($route.params.id)"
    />
    <div v-else class="d-flex">
      <b-button variant="light" @click="cancelContact">&lsaquo;</b-button>
      <h4 class="mb-0">聯絡</h4>
    </div>
    <div v-if="contact">
      <b-card class="mb-4 bg-light border-0">
        <CardHeader title="基本"></CardHeader>
        <b-row>
          <b-col cols="4">
            <b-form-group label="中文全名">
              <b-input-group>
                <b-form-input v-model="contact.nameZh" :disabled="$route.params.action == 'view' || action == 'view'" />
                <v-select
                  v-model="contact.nameZhTitle"
                  :options="['先生', '女士']"
                  :disabled="$route.params.action == 'view' || action == 'view'"
                />
              </b-input-group>
            </b-form-group>
          </b-col>
          <b-col cols="4">
            <b-form-group label="英文全名">
              <b-input-group>
                <v-select
                  v-model="contact.nameEnTitle"
                  :options="['Mr.', 'Ms.']"
                  :disabled="$route.params.action == 'view' || action == 'view'"
                />
                <b-form-input v-model="contact.nameEn" :disabled="$route.params.action == 'view' || action == 'view'" />
              </b-input-group>
            </b-form-group>
          </b-col>
          <b-col cols="4">
            <b-form-group label="別名">
              <b-form-input v-model="contact.alias" :disabled="$route.params.action == 'view' || action == 'view'" />
            </b-form-group>
          </b-col>
          <b-col cols="6">
            <b-form-group label="身份證號碼">
              <b-form-input v-model="contact.idCard" :disabled="$route.params.action == 'view' || action == 'view'" />
            </b-form-group>
          </b-col>
          <b-col cols="6">
            <b-form-group label="國籍">
              <b-form-input
                v-model="contact.nationality"
                :disabled="$route.params.action == 'view' || action == 'view'"
              />
            </b-form-group>
          </b-col>
          <b-col cols="6">
            <b-form-group label="護照號碼">
              <b-form-input
                v-model="contact.passportNumber"
                :disabled="$route.params.action == 'view' || action == 'view'"
              />
            </b-form-group>
          </b-col>
          <b-col cols="6">
            <b-form-group label="護照到期日">
              <b-form-datepicker
                :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
                reset-button
                placeholder=""
                v-model="contact.passportExpiryDate"
                :disabled="$route.params.action == 'view' || action == 'view'"
              >
              </b-form-datepicker>
            </b-form-group>
          </b-col>
          <b-col cols="6">
            <b-form-group label="電話號碼">
              <b-form-input
                v-model="contact.phoneNumber"
                :disabled="$route.params.action == 'view' || action == 'view'"
              />
            </b-form-group>
          </b-col>
          <b-col cols="6">
            <b-form-group label="電郵地址">
              <b-input-group>
                <b-form-input
                  v-model="contact.emailAddress"
                  :disabled="$route.params.action == 'view' || action == 'view'"
                />

                <b-input-group-append>
                  <b-button
                    @click="handleOpenOutlook"
                    variant="outline-primary"
                    size="sm"
                    :disabled="$route.params.action !== 'view' && action !== 'view'"
                    >打開 Outlook</b-button
                  >
                </b-input-group-append>
              </b-input-group>
            </b-form-group>
          </b-col>
          <b-col cols="6">
            <b-form-group label="取信號碼">
              <b-form-input
                v-model="contact.receiptNumber"
                :disabled="$route.params.action == 'view' || action == 'view'"
              />
            </b-form-group>
          </b-col>
          <b-col cols="6">
            <b-form-group label="常用語言">
              <v-select
                v-model="contact.preferredLanguage"
                :options="['中', '英']"
                :disabled="$route.params.action == 'view' || action == 'view'"
              />
            </b-form-group>
          </b-col>
          <b-col cols="12">
            <b-form-group label="住址">
              <b-form-input v-model="contact.address" :disabled="$route.params.action == 'view' || action == 'view'" />
            </b-form-group>
          </b-col>
        </b-row>
        <b-row>
          <b-col cols="4">
            <b-form-group label="認證">
              <v-select
                v-model="contact.certificationType"
                :options="['不適用', '親身會面', '視像會面', '持證件認證照片', '個人帳戶轉戶', '拍攝身份認證錄影']"
                :disabled="$route.params.action == 'view' || action == 'view'"
              />
            </b-form-group>
          </b-col>
          <b-col cols="4">
            <b-form-group label="認證同事">
              <b-form-input
                v-model="contact.certificationColleague"
                :disabled="$route.params.action == 'view' || action == 'view'"
              />
            </b-form-group>
          </b-col>
          <b-col cols="4">
            <b-form-group label="認證日期">
              <b-form-datepicker
                :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
                reset-button
                placeholder=""
                v-model="contact.certificationDate"
                :disabled="$route.params.action == 'view' || action == 'view'"
              >
              </b-form-datepicker>
            </b-form-group>
          </b-col>
          <b-col cols="12">
            <b-form-group label="認證詳情">
              <b-form-textarea
                v-model="contact.certificationDetails"
                :disabled="$route.params.action == 'view' || action == 'view'"
              />
            </b-form-group>
          </b-col>
          <b-col cols="12">
            <b-form-group label="備註">
              <b-form-textarea
                v-model="contact.remark"
                :disabled="$route.params.action == 'view' || action == 'view'"
              />
            </b-form-group>
          </b-col>
        </b-row>
      </b-card>
    </div>
    <template v-if="action !== 'view'">
      <b-button
        v-if="$route.params.id == 'create' || action == 'create'"
        block
        variant="primary"
        @click="createContactItem"
      >
        <b-icon class="mr-1" icon="check" />
        <span>儲存</span>
      </b-button>
      <b-button v-else block variant="warning" @click="updateContactItem" v-show="$route.params.action == 'edit'">
        <b-icon class="mr-1" icon="check" />
        <span>修改</span>
      </b-button>
    </template>
  </b-container>
</template>

<script setup>
import { createContact, deleteContact, getContact, updateContact } from '@/api/contact';
import Header from '@/components/Header.vue';
import { useBvModal } from '@/composables/bvModal';
import { useApiStore } from '@/store/';
import { onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router/composables';
import { useRouter } from 'vue-router/composables';

const bvModal = useBvModal();
const apiStore = useApiStore();
const router = useRouter();
const route = useRoute();

const props = defineProps({
  contactId: Number,
  action: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['updateContactDetail']);

const contact = ref({
  nameZh: '',
  nameZhTitle: '',
  nameEn: '',
  nameEnTitle: '',
  alias: '',
  idCard: '',
  nationality: '',
  passportNumber: '',
  passportExpiryDate: '',
  phoneNumber: '',
  emailAddress: '',
  address: '',
  certificationType: '',
  certificationColleague: '',
  certificationDate: '',
  remark: '',
  certificationDetails: '',
});

const cancelContact = () => {
  contact.value = {};
  bvModal.hide('contact-modal');
};

const fetchContactItem = async id => {
  const result = await apiStore.handleApiCall(
    () => getContact(id),
    // '獲取聯絡成功',
    '獲取聯絡失敗'
  );
  contact.value = result;
};

const createContactItem = async () => {
  const createContactBody = contact.value;
  await apiStore.handleApiCall(() => createContact(createContactBody), '新增聯絡成功', '新增聯絡失敗');
  if (props.action === 'create') {
    emit('updateContactDetail');
  } else {
    router.push('/contacts');
  }
};

const updateContactItem = async () => {
  const updateContactBody = contact.value;
  await apiStore.handleApiCall(() => updateContact(route.params.id, updateContactBody), '修改聯絡成功', '修改聯絡失敗');
  router.push('/contacts');
};

const removeContactItem = async id => {
  await apiStore.handleApiCall(() => deleteContact(id), '刪除聯絡成功', '刪除聯絡失敗');
  router.push('/contacts');
};

const isEmailValid = email => {
  return email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const handleOpenOutlook = () => {
  if (!isEmailValid(contact.value.emailAddress)) {
    alert('请确保邮箱地址格式正确');
    return;
  }

  window.location.href = `mailto:${contact.value.emailAddress}`;
};

onMounted(async () => {
  if (route.params.id !== 'create' && route.path.includes('contacts')) {
    await fetchContactItem(route.params.id);
  }
  if (props.contactId) {
    await fetchContactItem(props.contactId);
  }
});

watch(
  () => props.contactId,
  async newContactId => {
    if (newContactId && props.action == 'view') {
      try {
        await fetchContactItem(newContactId);
      } catch (error) {
        contact.value = {};
        console.error('獲取联系人信息失敗:', error);
      }
    }
  }
);
</script>
