<template>
  <b-container fluid class="py-4">
    <!-- pageHeader -->
    <div
      class="mb-4 d-flex justify-content-between align-items-center w-100 p-2"
      style="background-color: rgba(255, 123, 0, 0.1); border-radius: 4px"
    >
      <div>
        <div class="d-flex align-items-center">
          <b-button variant="light" @click="$router.push('/quotes')">&lsaquo;</b-button>
          <h4 class="mt-2 ml-2">{{ $route.params.id == 'create' ? '新增報價' : quote?.referenceNumber }}</h4>
          <b-badge
            v-if="$route.params.id !== 'create' && quote.status"
            class="ml-2"
            :variant="statusBadge[quote.status].variant"
          >
            <span>{{ statusBadge[quote.status].label }}</span>
          </b-badge>
        </div>
      </div>
      <div v-if="$route.params.action == 'view'">
        <b-button class="ml-2" variant="warning" @click="$router.push(`/quotes/${$route.params.id}/edit`)"
          >修正
        </b-button>
        <b-button v-if="quote.id" class="ml-2" @click="printQuote">
          <b-icon class="mr-1" icon="printer" /><span>打印</span>
        </b-button>
      </div>
      <div class="d-flex" v-if="$route.params.action !== 'view'">
        <b-button v-if="quote.status == 'draft'" class="ml-2" variant="success" @click="onConfirmQuote">
          <b-icon class="mr-1" icon="check" /> <span>確認</span></b-button
        >
        <b-button
          v-if="quote.status == 'confirmed'"
          class="ml-2"
          variant="primary"
          `
          @click="
            isPreviewInvoice = true;
            isPreviewMode = true;
          "
        >
          <b-icon class="mr-1" icon="file-text" /> <span>生成帳單</span></b-button
        >
        <!-- SubmitButtons -->
        <div v-if="!statusValidation()">
          <b-button v-if="$route.params.id == 'create'" class="ml-2" variant="primary" @click="isPreviewMode = true">
            <b-icon class="mr-1" icon="clipboard" /> <span>生成報價</span>
          </b-button>
          <!-- <b-button v-if="$route.params.id == 'create'" class="ml-2" variant="dark" @click="isPreviewMode = true">
            <b-icon class="mr-1" icon="clipboard" /> <span>預覽報價</span>
          </b-button> -->

          <!-- <b-button v-else class="ml-2" variant="warning" @click="update">修正報價 </b-button> -->
          <b-button v-else class="ml-2" variant="warning" @click="isPreviewMode = true">修正報價 </b-button>
        </div>

        <b-button v-if="quote.id" class="ml-2" variant="danger" @click="onCancelQuote">
          <b-icon class="mr-1" icon="x" /> <span>作廢</span></b-button
        >
        <b-button v-if="quote.id" class="ml-2" variant="dark" @click="onCopyQuote">
          <b-icon class="mr-1" icon="files" /> <span>複製報價</span></b-button
        >
        <!-- <b-button v-if="quote.id" class="ml-2" variant="dark" @click="isPreviewMode = true">
          <b-icon class="mr-1" icon="clipboard" /> <span>預覽報價2</span>
        </b-button> -->
        <b-button v-if="quote.id" class="ml-2" @click="printQuote">
          <b-icon class="mr-1" icon="printer" /><span>打印</span>
        </b-button>
      </div>
    </div>
    <!-- basicInfo -->
    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="基本">
        <b-form-checkbox
          class="ml-2"
          size="lg"
          v-model="newCustomer"
          switch
          inline
          @change="switchCheckBox"
          :disabled="statusValidation()"
        >
          <small>{{ newCustomer ? '新客戶' : '現有客戶' }}</small>
        </b-form-checkbox>
      </CardHeader>
      <b-row>
        <template v-if="newCustomer">
          <b-col cols="12" md="6">
            <b-form-group label="新公司">
              <b-form-input v-model="quote.companyName" :disabled="statusValidation()" />
            </b-form-group>
          </b-col>
          <b-col cols="12" md="6">
            <b-form-group label="新客戶">
              <b-form-input v-model="quote.contactName" :disabled="statusValidation()" />
            </b-form-group>
          </b-col>
        </template>
        <template v-else>
          <b-col cols="12">
            <b-form-group label="搜尋公司">
              <b-input-group>
                <b-form-select
                  :disabled="statusValidation()"
                  :options="searchOptions"
                  v-model="searchKey"
                ></b-form-select>
                <b-form-input :disabled="statusValidation()" v-model="searchKeyword"></b-form-input>
                <b-button :disabled="statusValidation()" variant="primary" @click="searchCompany">
                  <b-icon icon="search" />
                  <span> 搜尋</span>
                </b-button>
              </b-input-group>
            </b-form-group>
          </b-col>
          <b-col cols="12" md="6" v-if="quote.companyId">
            <b-form-group label="File Number">
              <b-form-input :value="findFileNumber(quote.companyId)" readonly />
            </b-form-group>
          </b-col>
          <b-col cols="12" md="6" v-if="quote.companyId">
            <b-form-group label="Service Number">
              <b-form-input :value="findServiceNumber(quote.companyId)" readonly />
            </b-form-group>
          </b-col>
          <b-col cols="12" md="6">
            <b-form-group label="現有公司">
              <v-select
                :getOptionLabel="option => option.text"
                :reduce="option => option.value"
                v-model="quote.companyId"
                :disabled="statusValidation()"
                :options="companyOptions"
                @input="findContacts"
              />
            </b-form-group>
          </b-col>
          <b-col cols="12" md="6">
            <b-form-group label="現有客戶">
              <v-select
                :getOptionLabel="option => option.text"
                :reduce="option => option.value"
                v-model="quote.contactId"
                :disabled="statusValidation()"
                :options="contactOptions"
                @input="setContact"
              />
            </b-form-group>
          </b-col>
        </template>
      </b-row>
    </b-card>

    <b-row>
      <b-col cols="8">
        <b-card class="mb-4 bg-light border-0">
          <CardHeader title="詳細"></CardHeader>
          <b-row>
            <b-col cols="6">
              <b-form-group label="部門">
                <v-select
                  :getOptionLabel="option => option.text"
                  :reduce="option => option.value"
                  v-model="quote.departmentType"
                  :disabled="statusValidation()"
                  :options="departmentTypeOptions"
                >
                </v-select>
              </b-form-group>
            </b-col>
            <b-col cols="6">
              <b-form-group label="帳單類型">
                <b-form-select :disabled="statusValidation()" v-model="quote.template" :options="templateOption" />
              </b-form-group>
            </b-col>
            <b-col cols="4" md="4">
              <b-form-group label="報價日期">
                <b-form-datepicker
                  :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
                  reset-button
                  placeholder=""
                  :disabled="statusValidation()"
                  v-model="quote.issueDate"
                />
              </b-form-group>
            </b-col>
            <b-col cols="4" md="4">
              <b-form-group label="有效日期">
                <b-form-datepicker
                  :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
                  reset-button
                  placeholder=""
                  :disabled="statusValidation()"
                  v-model="quote.dueDate"
                />
              </b-form-group>
            </b-col>
            <b-col cols="4" md="4" v-if="role.isAdmin">
              <b-form-group label="狀態">
                <v-select
                  v-model="quote.status"
                  :options="statusOptions"
                  :getOptionLabel="option => option.text"
                  :reduce="option => option.value"
                  :disabled="$route.params.action == 'view'"
                >
                </v-select>
              </b-form-group>
            </b-col>
            <b-col cols="12">
              <b-form-group label="備註">
                <b-form-textarea :disabled="statusValidation()" v-model="quote.remarks" />
              </b-form-group>
            </b-col>
          </b-row>
        </b-card>
      </b-col>
      <b-col cols="4">
        <!-- AmountSection -->
        <b-card class="mb-4 bg-light border-0">
          <CardHeader title="金額"> </CardHeader>

          <b-row>
            <b-col cols="12">
              <b-form-group label="項目小計">
                <b-form-input v-model.number="quote.grossAmount" disabled />
              </b-form-group>
            </b-col>
            <b-col cols="12">
              <b-form-group label="優惠小計">
                <b-form-input v-model.number="quote.discountAmount" type="number" disabled />
              </b-form-group>
            </b-col>
            <b-col cols="12">
              <b-form-group label="總金額">
                <b-form-input v-model.number="quote.totalAmount" disabled />
              </b-form-group>
            </b-col>
            <b-col cols="12">
              <b-form-group label="幣種">
                <b-form-select :disabled="statusValidation()" v-model="quote.currency" :options="currencyOptions" />
              </b-form-group>
            </b-col>
          </b-row>
        </b-card>
      </b-col>
    </b-row>

    <!-- LineSection -->
    <QuoteLineTable :items="quote.lines" :disabled="statusValidation()" @updateQuoteLines="updateQuoteLines" />
    <!-- DiscountSection -->
    <QuoteDiscountTable
      :quote="quote"
      :items="quote.discounts"
      :disabled="statusValidation()"
      @updateQuoteDiscounts="updateQuoteDiscounts"
    />
    <!-- NoteSection -->
    <QuoteNoteTable :items="quote.notes" :disabled="statusValidation()" @updateQuoteNotes="updateQuoteNotes" />

    <b-modal
      v-model="isPreviewMode"
      id="quote-preview-modal"
      title="預覽"
      size="xl"
      centered
      scrollable
      backdrop="static"
      keyboard="false"
      class="quote-preview-modal"
      @hidden="
        isPreviewMode = false;
        isPreviewInvoice = false;
      "
    >
      <!-- 彈窗內容區：保留原有預覽結構，移除調試用的{{ quote }}（如需保留可註釋） -->
      <div class="preview-content">
        <div id="app">
          <div>
            <InvoiceTemplate v-if="isPreviewInvoice" :type="quote.template" :content="quote"></InvoiceTemplate>
            <QuotationTemplate v-else :type="quote.template" :content="quote"></QuotationTemplate>
          </div>
        </div>
      </div>

      <!-- 彈窗底部：操作按鈕組（替代原有內嵌按鈕） -->
      <template #modal-footer>
        <div class="d-flex justify-content-center gap-3 w-100 preview-buttons">
          <b-button variant="danger" size="lg" @click="isPreviewMode = false">
            <b-icon class="mr-1" icon="x" /> <span>取消</span>
          </b-button>
          <b-button v-if="isPreviewInvoice" variant="primary" size="lg" @click="onQuoteToInvoice()">
            <b-icon class="mr-1" icon="check" /> <span>確認並列印</span>
          </b-button>

          <b-button
            v-else
            :variant="quote.id ? 'warning' : 'primary'"
            size="lg"
            @click="quote.id ? update() : submit()"
          >
            <b-icon class="mr-1" icon="check" /> <span>{{ quote.id ? '修改並列印' : '新增並列印' }}</span>
          </b-button>

          <!-- <b-button variant="primary" size="lg" @click="printQuote">
            <b-icon class="mr-1" icon="printer" /> <span>列印</span>
          </b-button> -->
          <!-- <b-button variant="secondary" size="lg" @click="handlePreviewEdit">
            <b-icon class="mr-1" icon="pencil" /> <span>繼續編輯</span>
          </b-button> -->
        </div>
      </template>
    </b-modal>

    <b-card style="display: none">
      <div id="app" ref="document">
        <div id="element-to-convert">
          <InvoiceTemplate v-if="isPreviewInvoice" :type="quote.template" :content="quote"></InvoiceTemplate>
          <QuotationTemplate v-else :type="quote.template" :content="quote"></QuotationTemplate>
        </div>
      </div>
    </b-card>
  </b-container>
</template>

<script setup>
import { getContact, listContacts } from '@/api/contact';
import { getCompany, listCompanies, listCompaniesByKey } from '@/api/contact/company';
import { confirmInvoice, getInvoice } from '@/api/receipt/invoice';
import {
  cancelQuote,
  confirmQuote,
  copyQuote,
  createQuote,
  getQuote,
  quoteToInvoice,
  updateQuote,
} from '@/api/receipt/quote';
import QuoteDiscountTable from '@/components/tables/QuoteDiscountTable.vue';
import QuoteLineTable from '@/components/tables/QuoteLineTable.vue';
import QuoteNoteTable from '@/components/tables/QuoteNoteTable.vue';
import { showToast, useBvToast } from '@/composables/bvToast';
import { globalStore, useApiStore, userLogin } from '@/store/';
import html2pdf from 'html2pdf.js';
import { template } from 'lodash';
import { storeToRefs } from 'pinia';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router/composables';
import { useRouter } from 'vue-router/composables';

import InvoiceTemplate from '../components/template/InvoiceTemplate.vue';
import QuotationTemplate from '../components/template/QuotationTemplate.vue';

const apiStore = useApiStore();
const router = useRouter();
const route = useRoute();
const bvToast = useBvToast();
const user = userLogin();
const { staff } = storeToRefs(user);
const role = ref(staff.value.role);
const { departmentTypeOptions } = globalStore();

const newCustomer = ref(false);
const searchKey = ref('fileNumber');
const searchKeyword = ref();
const searchOptions = [
  { text: 'File Number:', value: 'fileNumber' },
  { text: 'Service Number:', value: 'serviceNumber' },
];
const companyOptions = ref([{ text: '請選擇公司', value: null, disabled: true }]);
const contactOptions = ref([{ text: '請選擇聯絡人', value: null, disabled: true }]);

const isPreviewMode = ref(false);
const isPreviewInvoice = ref(false);
const quote = ref({
  companyId: null,
  companyName: '',
  contactId: null,
  contactName: '',
  template: null,
  status: '',
  departmentType: null,
  issueDate: getFormattedDate(),
  dueDate: null,
  currency: 'hkd',
  grossAmount: 0,
  discountAmount: 0,
  totalAmount: 0,
  remarks: '',
  lines: [],
  discounts: [],
  notes: [],
});

const templateOption = [
  { text: 'CB - VO / 無限公司 / 其他 / 會議室', value: 'CB' },
  { text: 'SOWC (LOGO Coffice)', value: 'Coffice1' },
  { text: '服務式辦公室-尖沙咀/TW', value: 'Coffice2' },
  { text: 'SO SS / SO LCK', value: 'Coffice3' },
  { text: 'CL-HKD', value: 'CL' },
  { text: 'CP-HKD', value: 'CP' },
  { text: 'Account & Audit', value: 'CA' },
  { text: 'Account & Audit by Danny with payment', value: 'CPA1' },
  { text: 'Account & Audit by Danny (without payment)', value: 'CPA2' },
  { text: 'BLANK (全空白)', value: null },
];

const statusBadge = {
  draft: { variant: 'secondary', label: '草稿' },
  confirmed: { variant: 'success', label: '已接受' },
  cancelled: { variant: 'danger', label: '已作廢' },
};

const statusOptions = [
  {
    text: '草稿',
    value: 'draft',
  },

  {
    text: '已作廢',
    value: 'cancelled',
  },
  {
    text: '已接受',
    value: 'confirmed',
  },
];

const currencyOptions = [
  { text: '請選擇幣種', value: null, disabled: true },
  { text: 'HKD', value: 'hkd' },
  { text: 'USD', value: 'usd' },
  { text: 'RMB', value: 'rmb' },
];

const switchCheckBox = () => {
  quote.value.companyId = null;
  quote.value.contactId = null;
};

function getFormattedDate() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}
const findFileNumber = companyId => {
  const company = companyOptions.value.find(company => company.value === companyId);
  return company ? company.fileNumber : '';
};

const findServiceNumber = companyId => {
  const company = companyOptions.value.find(company => company.value === companyId);
  return company ? company.serviceNumber : '';
};

const updateTotalAmount = () => {
  quote.value.grossAmount = quote.value.lines.reduce((acc, line) => acc + line.totalAmount, 0);
  quote.value.discountAmount = quote.value.discounts.reduce((acc, discount) => acc + discount.totalAmount, 0);
  quote.value.totalAmount = quote.value.grossAmount - quote.value.discountAmount;
};

const updateQuoteLines = lines => {
  quote.value.lines = lines;
  updateTotalAmount();
};

const updateQuoteNotes = notes => {
  quote.value.notes = notes;
};

const updateQuoteDiscounts = discounts => {
  quote.value.discounts = discounts;
  updateTotalAmount();
};

const quoteRequestBody = () => {
  const {
    companyId,
    companyName,
    contactId,
    contactName,
    template,
    departmentType,
    issueDate,
    dueDate,
    currency,
    grossAmount,
    discountAmount,
    totalAmount,
    remarks,
    lines,
    discounts,
    notes,
    status,
  } = quote.value;

  const processedLines = lines.map(line => {
    const {
      productId,
      productVariantId,
      label,
      currency,
      price,
      quantity,
      discountAmount,
      totalAmount,
      remarks,
      startedAt,
      endedAt,
      discounts: lineDiscounts,
      notes: lineNotes,
    } = line;

    const processedDiscounts =
      lineDiscounts?.map(discount => {
        const { discountId, label, currency, totalAmount } = discount;
        return { discountId, label, currency, totalAmount };
      }) ?? [];

    const processedNotes =
      lineNotes?.map(note => {
        const { noteId, title, content, isHidden } = note;
        return { noteId, title, content, isHidden };
      }) ?? [];

    return {
      productId,
      productVariantId,
      discountAmount,
      label,
      currency,
      price,
      quantity,
      totalAmount,
      remarks,
      startedAt,
      endedAt,
      discounts: processedDiscounts,
      notes: processedNotes,
    };
  });

  return {
    companyId,
    companyName,
    contactId,
    contactName,
    template,
    departmentType,
    issueDate,
    dueDate,
    currency,
    grossAmount,
    discountAmount,
    totalAmount,
    remarks,
    lines: processedLines,
    discounts: discounts ?? [],
    notes: notes ?? [],
    status,
  };
};
const submit = async () => {
  const createQuoteBody = quoteRequestBody();
  if (!createQuoteBody.departmentType) {
    showToast(bvToast, '請選擇部門', 'danger');
    return;
  }
  if (!createQuoteBody.companyId && !createQuoteBody.companyName) {
    showToast(bvToast, '請選擇或輸入公司名稱', 'danger');
    return;
  }
  createQuoteBody.status = 'draft';
  try {
    const result = await createQuote(createQuoteBody);
    if (result) {
      showToast(bvToast, '新增報價成功', 'success');
    }

    isPreviewMode.value = false;
    const quoteData = await getQuote(result.id);
    quote.value = quoteData;
    printQuote(quoteData);
    router.push('/quotes/' + result.id + '/view');
  } catch (error) {
    showToast(bvToast, '新增報價失敗 ' + error, 'danger');
  }
};

const handlePreviewEdit = async () => {
  if (!isPreviewInvoice.value) {
    const createQuoteBody = quoteRequestBody();
    if (!createQuoteBody.departmentType) {
      showToast(bvToast, '請選擇部門', 'danger');
      return;
    }
    if (!createQuoteBody.companyId && !createQuoteBody.companyName) {
      showToast(bvToast, '請選擇或輸入公司名稱', 'danger');
      return;
    }
    createQuoteBody.status = 'draft';
    try {
      const result = await createQuote(createQuoteBody);
      if (result) {
        showToast(bvToast, '新增報價成功', 'success');
      }
      isPreviewMode.value = false;
      const quoteData = await getQuote(result.id);
      quote.value = quoteData;
      printQuote(quoteData);
      router.push('/quotes/' + result.id + '/edit');
    } catch (error) {
      showToast(bvToast, '新增報價失敗 ' + error, 'danger');
    }
  } else {
    await onQuoteToInvoice();
  }
};

const update = async () => {
  const updateQuoteBody = quoteRequestBody();
  if (!updateQuoteBody.departmentType) {
    showToast(bvToast, '請選擇部門', 'danger');
    return;
  }
  if (!updateQuoteBody.companyId && !updateQuoteBody.companyName) {
    showToast(bvToast, '請選擇或輸入公司名稱', 'danger');
    return;
  }
  try {
    const result = await updateQuote(route.params.id, updateQuoteBody);
    if (result) {
      showToast(bvToast, '修改報價成功', 'success');
    }
    isPreviewMode.value = false;
    const quoteData = await getQuote(result.id);
    quote.value = quoteData;
    printQuote(quoteData);
    router.push(`/quotes/${result.id}/view`);
  } catch (error) {
    showToast(bvToast, '修改報價失敗 ' + error, 'danger');
  }
};

const findContacts = async companyId => {
  const result = await getCompany(companyId);
  quote.value.company = result;

  contactOptions.value = result.contacts.map(contact => ({
    text: contact.nameEn,
    value: contact.id,
  }));
};

const setContact = async contactId => {
  quote.value.contactId = null;
  const result = await getContact(contactId);

  quote.value.contactId = contactId;
  quote.value.contact = result;
  console.log('contact', quote.value);
};

const onConfirmQuote = async () => {
  if (quote.value.companyId === null) {
    showToast(bvToast, '新公司不能開帳單，請到資料庫增加公司資料', 'danger');
    return;
  }

  const updateQuoteBody = quoteRequestBody();
  try {
    const result = await updateQuote(route.params.id, updateQuoteBody);

    if (result) {
      const confirmResult = await confirmQuote(route.params.id);
      if (confirmResult) {
        const quoteData = await getQuote(route.params.id);
        printQuote(quoteData);
        showToast(bvToast, '確認報價成功', 'success');
        window.location.reload();
      }
    }
  } catch (error) {
    showToast(bvToast, '確認報價失敗 ' + error, 'danger');
  }
};

const onQuoteToInvoice = async () => {
  console.log('quote to invoice');
  try {
    const result = await quoteToInvoice(route.params.id);
    if (result) {
      showToast(bvToast, '生成賬單成功', 'success');
      const confirmResult = await confirmInvoice(result.id);
      isPreviewMode.value = false;
      const invoiceData = await getInvoice(confirmResult.id);
      // quote.value = quoteData;
      printQuote(invoiceData);
      router.push(`/invoices/${confirmResult.id}/edit`);
    }
  } catch (error) {
    showToast(bvToast, '生成賬單失敗 ' + error, 'danger');
  }
};

const onCancelQuote = async () => {
  const result = await cancelQuote(route.params.id);
  if (result) {
    showToast(bvToast, '取消報價成功', 'success');

    router.push('/quotes');
  }
};

const onCopyQuote = async () => {
  const result = await copyQuote(route.params.id);
  if (result) {
    showToast(bvToast, '複製報價成功', 'success');

    router.push('/quotes');
  }
};

function printQuote(quoteData) {
  html2pdf(document.getElementById('element-to-convert'), {
    margin: 1,
    filename: quoteData.referenceNumber ?? quote.value.referenceNumber + '.pdf',
    pagebreak: { mode: 'avoid-all', before: '#page2el' },
    html2canvas: { scale: 4 },
    jsPDF: { unit: 'mm', format: 'a3', orientation: 'portrait' },
  });
}

const statusValidation = () => {
  if (role.value.isAdmin) {
    return route.params.action === 'view';
  }
  return ['posted', 'confirmed', 'cancelled'].includes(quote.value.status) || route.params.action === 'view';
};

const searchCompany = async () => {
  const result = await apiStore.handleApiCall(
    () => listCompaniesByKey(searchKey.value, searchKeyword.value),
    '公司列表加載成功',
    '公司列表加載失敗'
  );
  companyOptions.value = result.records.map(company => ({
    value: company.id,
    text: `(${company.fileNumber || company.serviceNumber})${company.nameEn}`,
    fileNumber: company.fileNumber,
    serviceNumber: company.serviceNumber,
  }));
};

onMounted(async () => {
  const companiesResult = await listCompanies(1, 10000);
  companyOptions.value = companiesResult.records.map(company => ({
    value: company.id,
    text: '(#F:' + company.fileNumber + ' #S:' + company.serviceNumber + ')' + company.nameEn,
    fileNumber: company.fileNumber,
    serviceNumber: company.serviceNumber,
    nameEn: company.nameEn,
    nameZh: company.nameZh,
    id: company.id,
  }));

  const contactsResult = await listContacts(1, 10000);

  contactOptions.value = contactsResult.records.map(contact => ({
    value: contact.id,
    text: contact.nameEn,
  }));

  if (route.params.id !== 'create') {
    const result = await getQuote(route.params.id);
    quote.value = result;
    if (!result.companyId) {
      const companyResult = companyOptions.value.find(company => {
        return company.nameEn === result.companyName || company.nameZh === result.companyName;
      });
      if (companyResult) {
        console.log('have company');
        quote.value.companyId = companyResult.value;
        quote.value.companyName = companyResult.nameEn;
        quote.value.fileNumber = companyResult.fileNumber;
        quote.value.serviceNumber = companyResult.serviceNumber;
      } else {
        quote.value.companyId = null;
        newCustomer.value = true;
      }
    } else {
      findContacts(quote.value.companyId);
      newCustomer.value = false;
    }
  }
});
</script>

<style scoped>
/* 預覽卡片樣式優化 */
.preview-card {
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  border: 1px solid #e9ecef;
}

/* 預覽標題樣式 */
.preview-header {
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #e9ecef;
}

/* 預覽內容區域樣式 */
.preview-content {
  padding: 2rem;
  background-color: #ffffff;
  min-height: 600px;
}

/* 底部按鈕組樣式 */
.preview-buttons {
  margin-top: 1.5rem;
  padding: 1rem 0;
  gap: 1rem !important;
}

.preview-buttons .b-button {
  min-width: 120px;
}

/* 彈窗內預覽樣式優化 */
.quote-preview-modal {
  --bs-modal-width: 90%; /* 自定義彈窗寬度（xl尺寸下可進一步擴展） */
}

.quote-preview-modal .modal-body {
  padding: 0;
}

.preview-content {
  padding: 2rem;
  background-color: #ffffff;
  min-height: 600px;
  box-sizing: border-box;
}

/* 彈窗底部按鈕組樣式 */
.preview-buttons {
  margin-top: 0;
  padding: 1rem 0;
  gap: 1rem !important;
}

.preview-buttons .b-button {
  min-width: 120px;
}
</style>
