<template>
  <b-container fluid class="py-4">
    <div
      class="mb-4 d-flex justify-content-between align-items-center w-100 p-2"
      style="background-color: rgba(0, 123, 255, 0.1); border-radius: 4px"
    >
      <div>
        <div class="d-flex align-items-center">
          <b-button variant="light" @click="$router.push('/invoices')">&lsaquo;</b-button>
          <h4 class="mt-2 ml-2">{{ $route.params.id == 'create' ? '新增帳單' : invoice?.referenceNumber }}</h4>
          <b-badge
            v-if="$route.params.id !== 'create' && invoice.status"
            class="ml-2"
            :variant="statusBadge[invoice.status].variant"
          >
            <span>{{ statusBadge[invoice.status].label }}</span>
          </b-badge>
        </div>
      </div>
      <div v-if="$route.params.action == 'view'">
        <b-button class="ml-2" variant="warning" @click="$router.push(`/invoices/${$route.params.id}/edit`)"
          >修正
        </b-button>
        <b-button v-if="invoice.id" class="ml-2" @click="printInvoice">
          <b-icon class="mr-1" icon="printer" /><span>打印</span>
        </b-button>
      </div>
      <div class="d-flex" v-if="$route.params.action !== 'view'">
        <b-button v-if="invoice.status == 'draft'" class="ml-2" variant="success" @click="onConfirmInvoice">
          <b-icon class="mr-1" icon="check" /> <span>確認</span>
        </b-button>

        <div v-if="!statusValidation()">
          <b-button v-if="$route.params.id == 'create'" class="ml-2" variant="primary" @click="isPreviewMode = true">
            <b-icon class="mr-1" icon="clipboard" /> <span>生成帳單</span>
          </b-button>
          <b-button v-else class="ml-2" variant="warning" @click="isPreviewMode = true">修正帳單 </b-button>
        </div>

        <b-button v-if="invoice.id" class="ml-2" variant="danger" @click="onCancelInvoice">
          <b-icon class="mr-1" icon="x" /> <span>作廢</span>
        </b-button>
        <b-button v-if="invoice.id" class="ml-2" variant="dark" @click="onCopyInvoice">
          <b-icon class="mr-1" icon="files" /> <span>複製帳單</span></b-button
        >
        <b-button v-if="invoice.id" class="ml-2" @click="printInvoice">
          <b-icon class="mr-1" icon="printer" /><span>打印</span>
        </b-button>
      </div>
    </div>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="基本"> </CardHeader>
      <b-row>
        <template v-if="newCustomer">
          <b-col cols="12" md="6">
            <b-form-group label="新公司">
              <b-form-input v-model="invoice.companyName" :disabled="statusValidation()" />
            </b-form-group>
          </b-col>
          <b-col cols="12" md="6">
            <b-form-group label="新客戶">
              <b-form-input v-model="invoice.contactName" :disabled="statusValidation()" />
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
          <b-col cols="12" md="6" v-if="invoice.companyId">
            <b-form-group label="File Number">
              <b-form-input :value="findFileNumber(invoice.companyId)" readonly />
            </b-form-group>
          </b-col>
          <b-col cols="12" md="6" v-if="invoice.companyId">
            <b-form-group label="Service Number">
              <b-form-input :value="findServiceNumber(invoice.companyId)" readonly />
            </b-form-group>
          </b-col>
          <b-col cols="12" md="6">
            <b-form-group label="現有公司">
              <v-select
                :getOptionLabel="option => option.text"
                :reduce="option => option.value"
                v-model="invoice.companyId"
                :disabled="statusValidation()"
                :options="companyOptions"
                @input="getContact"
              />
            </b-form-group>
          </b-col>
          <b-col cols="12" md="6">
            <b-form-group label="現有客戶">
              <v-select
                :getOptionLabel="option => option.text"
                :reduce="option => option.value"
                v-model="invoice.contactId"
                :disabled="statusValidation()"
                :options="contactOptions"
              />
            </b-form-group>
          </b-col>
        </template>
        <b-col cols="12" md="6">
          <b-form-group label="部門">
            <v-select
              :getOptionLabel="option => option.text"
              :reduce="option => option.value"
              v-model="invoice.departmentType"
              :disabled="statusValidation()"
              :options="departmentTypeOptions"
            >
            </v-select>
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="幣種">
            <b-form-select :disabled="statusValidation()" v-model="invoice.currency" :options="currencyOptions" />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="帳單類型">
            <b-form-select :disabled="statusValidation()" v-model="invoice.template" :options="templateOption" />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="帳單日期">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              :disabled="statusValidation()"
              v-model="invoice.issueDate"
            />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="有效日期">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              :disabled="statusValidation()"
              v-model="invoice.dueDate"
            />
          </b-form-group>
        </b-col>

        <b-col cols="12">
          <b-form-group label="備註">
            <b-form-textarea :disabled="statusValidation()" v-model="invoice.remarks" />
          </b-form-group>
        </b-col>

        <b-col cols="12" v-if="role.isAdmin">
          <b-form-group label="狀態">
            <v-select
              v-model="invoice.status"
              :options="statusOptions"
              :getOptionLabel="option => option.text"
              :reduce="option => option.value"
              :disabled="$route.params.action == 'view'"
            >
            </v-select>
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <!-- LineSection -->
    <InvoiceLineTable
      :invoice="invoice"
      :items="invoice.lines"
      @updateInvoiceLines="updateInvoiceLines"
      :disabled="statusValidation()"
    />
    <!-- DiscountSection -->
    <InvoiceDiscountTable
      v-if="invoice.discounts"
      :invoice="invoice"
      :items="invoice.discounts"
      :disabled="statusValidation()"
      @updateInvoiceDiscounts="updateInvoiceDiscounts"
    />
    <!-- NoteSection -->
    <InvoiceNoteTable
      v-if="invoice.notes"
      :invoice="invoice"
      :disabled="statusValidation()"
      :items="invoice.notes"
      @updateInvoiceNotes="updateInvoiceNotes"
    />
    <!-- <b-card class="mb-4 bg-light border-0">
      <CardHeader title="附件"> </CardHeader>

      <b-form-group label="上傳圖片">
        <b-form-file placeholder="請上傳圖片"> </b-form-file>
      </b-form-group>
    </b-card> -->
    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="金額"></CardHeader>

      <b-row>
        <b-col cols="6">
          <b-form-group label="項目小計">
            <b-form-input v-model.number="invoice.grossAmount" disabled />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="優惠小計">
            <b-form-input v-model.number="invoice.discountAmount" type="number" disabled />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="總金額">
            <b-form-input v-model.number="invoice.totalAmount" disabled />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="剩餘金額">
            <b-form-input v-model.number="invoice.remainAmount" disabled />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>
    <!-- <b-card v-if="$route.params.action == 'receipts'" class="mb-4 bg-light border-0"> -->
    <!-- data.item.status === 'confirmed' || data.item.status === 'partial_paid' || data.item.status === 'paid'
        -->
    <b-card
      v-if="invoice.status === 'confirmed' || invoice.status === 'partial_paid' || invoice.status === 'paid'"
      class="mb-4 bg-light border-0"
    >
      <CardHeader title="付款欄位">
        <b-button
          class="ml-2"
          variant="primary"
          :disabled="invoice.status == 'paid' ?? statusValidation()"
          @click="$router.push(`/receipts/create?invoiceId=${$route.params.id}`)"
        >
          <b-icon class="mr-1" icon="clipboard" />
          <span>新增收款</span>
        </b-button>
      </CardHeader>
      <b-table :fields="fields" :items="receipts" sort-icon-left striped stickyHeader :noCollapse="false">
        <template #cell(status)="data">
          <h5>
            <b-badge :variant="receiptStatusBadge[data.value].variant">
              <span>{{ receiptStatusBadge[data.value].label }}</span>
            </b-badge>
          </h5>
        </template>
        <template #cell(issueDate)="data">
          <b-form-datepicker
            :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
            reset-button
            placeholder=""
            :value="data.value"
            disabled
          >
          </b-form-datepicker>
        </template>
        <template #cell(actions)="data">
          <div class="d-flex" style="width: 160px">
            <b-button
              class="mr-2"
              variant="dark"
              size="sm"
              :disabled="route.params.action === 'view'"
              @click="$router.push(`/receipts/${data.item.id}/view`)"
            >
              <b-icon class="mr-1" icon="eye" />
              <span>查看</span>
            </b-button>
            <b-button
              v-if="data.item.status !== 'cancelled'"
              class="mr-2"
              variant="warning"
              size="sm"
              :disabled="invoice.status == 'paid' ?? statusValidation()"
              @click="$router.push(`/receipts/${data.item.id}/edit`)"
            >
              <b-icon class="mr-1" icon="pencil" />
              <span>修改</span>
            </b-button>
          </div>
        </template>
      </b-table>
    </b-card>

    <b-modal
      v-model="isPreviewMode"
      id="invoice-preview-modal"
      title="預覽"
      size="xl"
      centered
      scrollable
      backdrop="static"
      keyboard="false"
      class="invoice-preview-modal"
    >
      <!-- 彈窗內容區：保留原有預覽結構，移除調試用的{{ quote }}（如需保留可註釋） -->
      <div class="preview-content">
        <div id="app">
          <div>
            <InvoiceTemplate :type="invoice.template" :content="invoice"></InvoiceTemplate>
          </div>
        </div>
      </div>

      <!-- 彈窗底部：操作按鈕組（替代原有內嵌按鈕） -->
      <template #modal-footer>
        <div class="d-flex justify-content-center gap-3 w-100 preview-buttons">
          <b-button variant="danger" size="lg" @click="isPreviewMode = false">
            <b-icon class="mr-1" icon="x" /> <span>取消</span>
          </b-button>

          <b-button :variant="invoice.id ? 'warning' : 'primary'" size="lg" @click="invoice.id ? update() : submit()">
            <b-icon class="mr-1" icon="check" /> <span>{{ invoice.id ? '修改並列印' : '新增並列印' }}</span>
          </b-button>
        </div>
      </template>
    </b-modal>

    <b-card style="display: none">
      <div id="app" ref="document">
        <div id="element-to-convert">
          <InvoiceTemplate :type="invoice.template" :content="invoice"></InvoiceTemplate>
        </div>
      </div>
    </b-card>
  </b-container>
</template>

<script setup>
import { listContacts } from '@/api/contact';
import { getCompany, listCompanies, listCompaniesByKey } from '@/api/contact/company';
import { listReceiptsByInvoiceId } from '@/api/receipt';
import {
  cancelInvoice,
  confirmInvoice,
  copyInvoice,
  createInvoice,
  getInvoice,
  updateInvoice,
} from '@/api/receipt/invoice';
import InvoiceDiscountTable from '@/components/tables/InvoiceDiscountTable.vue';
import InvoiceLineTable from '@/components/tables/InvoiceLineTable.vue';
import InvoiceNoteTable from '@/components/tables/InvoiceNoteTable.vue';
import { showToast, useBvToast } from '@/composables/bvToast';
import { globalStore, useApiStore, userLogin } from '@/store/';
import html2pdf from 'html2pdf.js';
import { storeToRefs } from 'pinia';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router/composables';
import { useRouter } from 'vue-router/composables';

import InvoiceTemplate from '../components/template/InvoiceTemplate.vue';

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
const fields = [
  { key: 'referenceNumber', label: '訂單號碼', thStyle: 'width: 20%', sortable: true },
  { key: 'method', label: '付款方法', thStyle: 'width: 10%', sortable: true },
  { key: 'totalAmount', label: '總金額', thStyle: 'width: 10%', sortable: true },
  { key: 'status', label: '狀態', thStyle: 'width: 10%', sortable: true },
  { key: 'issueDate', label: '日期', thStyle: 'width: 25%' },
  { key: 'remarks', label: '備註', thStyle: 'width: 10%' },
  { key: 'detail', label: '付款詳細', thStyle: 'width:10%' },
  { key: 'actions', label: '操作', thStyle: 'width: 30%', stickyColumn: true },
];
const companyOptions = ref([{ text: '請選擇公司', value: null, disabled: true }]);
const contactOptions = ref([{ text: '請選擇聯絡人', value: null, disabled: true }]);

const isPreviewMode = ref(false);
const invoice = ref({
  companyId: null,
  companyName: '',
  contactId: null,
  contactName: '',
  template: null,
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
  status: '',
});
const receipts = ref([]);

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
  cancelled: { variant: 'danger', label: '作廢' },
  confirmed: { variant: 'success', label: '待付款' },
  partial_paid: { variant: 'warning', label: '已付第一期' },
  paid: { variant: 'primary', label: '已完成付款' },
};

const receiptStatusBadge = {
  draft: { variant: 'secondary', label: '待付款' },
  cancelled: { variant: 'danger', label: '作廢' },
  confirmed: { variant: 'success', label: '已付款' },
};

const statusOptions = [
  {
    text: '草稿',
    value: 'draft',
  },
  {
    text: '待付款',
    value: 'confirmed',
  },
  {
    text: '部份付款',
    value: 'partial_paid',
  },
  {
    text: '已付款',
    value: 'paid',
  },
  {
    text: '已作廢',
    value: 'cancelled',
  },
];

const currencyOptions = [
  { text: '請選擇幣種', value: null, disabled: true },
  { text: 'HKD', value: 'hkd' },
  { text: 'USD', value: 'usd' },
  { text: 'RMB', value: 'rmb' },
];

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
  invoice.value.grossAmount = invoice.value.lines.reduce((acc, line) => acc + line.totalAmount, 0);
  invoice.value.discountAmount = invoice.value.discounts.reduce((acc, discount) => acc + discount.totalAmount, 0);
  invoice.value.totalAmount = invoice.value.grossAmount - invoice.value.discountAmount;
};

const invoiceRequestBody = () => {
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
  } = invoice.value;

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

const switchCheckBox = () => {
  invoice.value.companyId = null;
  invoice.value.contactId = null;
  invoice.value.companyName = '';
  invoice.value.contactName = '';
};
const submit = async () => {
  const createInvoiceBody = invoiceRequestBody();
  if (!createInvoiceBody.departmentType) {
    showToast(bvToast, '請選擇部門', 'danger');
    return;
  }
  if (!createInvoiceBody.companyId) {
    showToast(bvToast, '請選擇公司', 'danger');
    return;
  }

  createInvoiceBody.status = 'draft';
  try {
    const result = await createInvoice(createInvoiceBody);
    if (result) {
      const invoiceData = await getInvoice(result.id);
      printInvoice(invoiceData);
      showToast(bvToast, '新增帳單成功', 'success');
    }
    router.push('/invoices');
  } catch (error) {
    showToast(bvToast, '新增帳單失敗 ' + error, 'danger');
  }
};
const update = async () => {
  const updateInvoiceBody = invoiceRequestBody();
  if (!updateInvoiceBody.departmentType) {
    showToast(bvToast, '請選擇部門', 'danger');
    return;
  }
  if (!updateInvoiceBody.companyId) {
    showToast(bvToast, '請選擇公司', 'danger');
    return;
  }
  try {
    const result = await updateInvoice(route.params.id, updateInvoiceBody);
    if (result) {
      showToast(bvToast, '修改帳單成功', 'success');
    }
    isPreviewMode.value = false;
    router.push(`/invoices/${route.params.id}/view`);
  } catch (error) {
    showToast(bvToast, '修改帳單失敗 ' + error, 'danger');
  }
};

const getContact = async companyId => {
  const result = await getCompany(companyId);
  contactOptions.value = result.contacts.map(contact => ({
    text: contact.nameEn,
    value: contact.id,
  }));
};

const onConfirmInvoice = async () => {
  const updateInvoiceBody = invoiceRequestBody();
  try {
    const result = await updateInvoice(route.params.id, updateInvoiceBody);
    if (result) {
      const confirmResult = await confirmInvoice(route.params.id);
      if (confirmResult) {
        const invoiceData = await getInvoice(result.id);
        printInvoice(invoiceData);
        showToast(bvToast, '確認帳單成功', 'success');
        window.location.reload();
      }
    }
  } catch (error) {
    showToast(bvToast, '確認帳單失敗 ' + error, 'danger');
  }
};

const onCancelInvoice = async () => {
  const result = await cancelInvoice(route.params.id);
  if (result) {
    showToast(bvToast, '取消帳單成功', 'success');
    router.push('/invoices');
  }
};
const onCopyInvoice = async () => {
  const result = await copyInvoice(route.params.id);
  if (result) {
    showToast(bvToast, '複製帳單成功', 'success');
    router.push('/invoices');
  }
};
function printInvoice(invoiceData) {
  console.log('invoiceData', invoiceData, invoice.value);
  html2pdf(document.getElementById('element-to-convert'), {
    margin: 1,
    filename: invoiceData.referenceNumber ?? invoice.value.referenceNumber + '.pdf',
    pagebreak: { mode: 'avoid-all', before: '#page2el' },
    html2canvas: { scale: 4 },
    jsPDF: { unit: 'mm', format: 'a3', orientation: 'portrait' },
  });
}
const statusValidation = () => {
  if (role.value.isAdmin) {
    return route.params.action === 'view';
  }
  return (
    ['posted', 'confirmed', 'cancelled', 'partial_paid', 'paid'].includes(invoice.value.status) ||
    route.params.action === 'view'
  );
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

const updateInvoiceLines = lines => {
  invoice.value.lines = lines;
  updateTotalAmount();
};
const updateInvoiceNotes = notes => {
  invoice.value.notes = notes;
};
const updateInvoiceDiscounts = discounts => {
  invoice.value.discounts = discounts;
  updateTotalAmount();
};

const setCompanyOptions = async () => {
  const companiesResult = await listCompanies();
  companyOptions.value = companiesResult.records.map(company => ({
    value: company.id,
    text: '(#F:' + company.fileNumber + ' #S:' + company.serviceNumber + ')' + company.nameEn,
    fileNumber: company.fileNumber,
    serviceNumber: company.serviceNumber,
  }));
};

const setContactOptions = async () => {
  const contactsResult = await listContacts();
  contactOptions.value = contactsResult.records.map(contact => ({
    value: contact.id,
    text: contact.nameEn,
  }));
};

const handleInvoiceInfo = async () => {
  if (route.params.id !== 'create') {
    const result = await getInvoice(route.params.id);
    invoice.value = result;
    if (result.companyId === null) {
      newCustomer.value = true;
    } else {
      await getContact(result.companyId);
    }
  }
};

const handleReceiptsInfo = async () => {
  if (
    invoice.value.status === 'confirmed' ||
    invoice.value.status === 'partial_paid' ||
    invoice.value.status === 'paid'
  ) {
    const result = await listReceiptsByInvoiceId(route.params.id);
    receipts.value = result.records;
  }
};

onMounted(async () => {
  await setCompanyOptions();
  await setContactOptions();
  await handleInvoiceInfo();
  await handleReceiptsInfo();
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
.invoice-preview-modal {
  --bs-modal-width: 90%; /* 自定義彈窗寬度（xl尺寸下可進一步擴展） */
}

.invoice-preview-modal .modal-body {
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
