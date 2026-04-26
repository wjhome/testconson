<template>
  <b-container fluid class="py-4">
    <div v-if="isLoading" class="text-center">
      <b-spinner></b-spinner>
      <p>數據加載中，請稍候...</p>
    </div>
    <div
      v-else
      class="mb-4 d-flex justify-content-between align-items-center w-100 p-2"
      style="background-color: rgba(0, 255, 123, 0.1); border-radius: 4px"
    >
      <div>
        <div class="d-flex align-items-center">
          <b-button variant="light" @click="$router.go(-1)">&lsaquo;</b-button>
          <h4 class="mt-2">{{ $route.params.id == 'create' ? '新增收據' : receipt?.referenceNumber }}</h4>
        </div>
        <b-badge v-if="$route.params.id !== 'create' && receipt.status" :variant="statusBadge[receipt.status].variant">
          <span>{{ statusBadge[receipt.status].label }}</span>
        </b-badge>
      </div>
      <div class="d-flex">
        <div class="d-flex" v-if="$route.params.action !== 'view' && $route.params.id !== 'create'">
          <b-button
            v-if="receipt.status == 'draft'"
            class="mr-2"
            variant="success"
            @click="
              isPreviewMode = true;
              isOnPostReceipt = true;
            "
          >
            <b-icon class="mr-1" icon="check" /> <span>確認</span>
          </b-button>
          <b-button v-if="receipt.status == 'draft'" class="ml-2" variant="warning" @click="isPreviewMode = true"
            >修正收據
          </b-button>

          <b-button
            v-if="receipt.id && receipt.status !== 'cancelled'"
            class="mr-2"
            variant="danger"
            @click="onCancelReceipt"
          >
            <b-icon class="mr-1" icon="x" /> <span>作廢</span>
          </b-button>
        </div>
        <b-button v-if="receipt.id" @click="rePrintReceipt()"><span>打印</span></b-button>
      </div>
    </div>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col>
          <b-form-group label="帳單">
            <b-form-input v-if="receipt.invoice" :value="receipt.invoice?.referenceNumber" readonly></b-form-input>
            <b-form-select
              v-else
              v-model="receipt.invoiceId"
              :options="invoiceOptions"
              :disabled="statusValidation() || $route.query.invoiceId != null"
              @input="getInvoiceDetail(receipt.invoiceId)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="File Number">
            <b-form-input :value="receipt.invoice?.company?.fileNumber" readonly></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="幣種">
            <b-form-input :value="receipt.currency" disabled></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="帳單類型">
            <b-form-select :disabled="statusValidation()" v-model="receipt.template" :options="templateOption" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="金額"></CardHeader>
      <b-row>
        <b-col cols="12" md="6">
          <b-form-group label="付款方式">
            <b-form-select v-model="receipt.method" :options="methodOptions" :disabled="statusValidation()" />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="開收據日期">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              v-model="receipt.issueDate"
              :disabled="statusValidation()"
            />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="付款詳細">
            <b-form-textarea v-model="receipt.detail" :disabled="statusValidation()" />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="付款金額">
            <b-form-input v-model.number="receipt.totalAmount" :disabled="statusValidation()" />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="備註">
            <b-form-textarea v-model="receipt.remarks" :disabled="statusValidation()" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-button v-if="$route.params.id == 'create'" block class="mr-2" variant="primary" @click="isPreviewMode = true">
      <b-icon class="mr-1" icon="clipboard" /> <span>生成收據</span>
    </b-button>

    <b-modal
      v-model="isPreviewMode"
      id="receipt-preview-modal"
      title="預覽"
      size="xl"
      centered
      scrollable
      backdrop="static"
      keyboard="false"
      class="receipt-preview-modal"
      @hidden="
        isPreviewMode = false;
        isOnPostReceipt = false;
      "
    >
      <!-- {{ isPreviewInvoice }} -->
      <!-- 彈窗內容區：保留原有預覽結構，移除調試用的{{ quote }}（如需保留可註釋） -->
      <div class="preview-content">
        <div id="app" ref="document">
          <!-- <div id="element-to-convert"> -->
          <ReceiptTemplate v-if="receipt.invoice" :type="receipt.template" :content="receipt"></ReceiptTemplate>
          <!-- </div> -->
        </div>
      </div>
      <!-- :content="printReceiptData" -->
      <!-- 彈窗底部：操作按鈕組（替代原有內嵌按鈕） -->
      <template #modal-footer>
        <div class="d-flex justify-content-center gap-3 w-100 preview-buttons">
          <b-button variant="danger" size="lg" @click="isPreviewMode = false">
            <b-icon class="mr-1" icon="x" /> <span>取消</span>
          </b-button>

          <b-button v-if="receipt.id && !isOnPostReceipt" variant="warning" size="lg" @click="update">
            <b-icon class="mr-1" icon="check" /> <span>修改並列印</span>
          </b-button>

          <b-button v-else-if="isOnPostReceipt" variant="success" size="lg" @click="onPostReceipt">
            <b-icon class="mr-1" icon="check" /> <span>確認並列印</span>
          </b-button>

          <b-button v-else variant="primary" size="lg" @click="submit">
            <b-icon class="mr-1" icon="check" /> <span>新增並列印</span>
          </b-button>

          <!-- <b-button variant="primary" size="lg" @click="rePrintReceipt()">
            <b-icon class="mr-1" icon="printer" /> <span>列印</span>
          </b-button> -->
          <!-- <b-button variant="secondary" size="lg" @click="isPreviewMode = false">
            <b-icon class="mr-1" icon="pencil" /> <span>繼續編輯</span>
          </b-button> -->
        </div>
      </template>
    </b-modal>

    <div id="app" ref="document" style="margin-top: 60px; display: none">
      <div id="element-to-convert" style="padding: 60px">
        <ReceiptTemplate v-if="receipt.invoice" :type="receipt.template" :content="printReceiptData"></ReceiptTemplate>
      </div>
    </div>
  </b-container>
</template>

<script setup>
import { cancelReceipt, confirmReceipt, createReceipt, getReceipt, postReceipt, updateReceipt } from '@/api/receipt/';
import { getInvoice } from '@/api/receipt/invoice';
import { listInvoices } from '@/api/receipt/invoice';
import ReceiptTemplate from '@/components/template/ReceiptTemplate.vue';
import { showToast, useBvToast } from '@/composables/bvToast';
import html2pdf from 'html2pdf.js';
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router/composables';

const router = useRouter();
const route = useRoute();
const bvToast = useBvToast();
const isLoading = ref(true);
const receipt = ref({
  invoiceId: null,
  companyId: 0,
  contactId: 0,
  method: null,
  departmentType: '',
  currency: 'hkd',
  totalAmount: 0,
  remarks: '',
  status: '',
  invoice: null,
  template: null,
  issueDate: getFormattedDate(),
  description: '',
});
let printReceiptData = ref(null);
const isPreviewMode = ref(false);
const isOnPostReceipt = ref(false);

function getFormattedDate() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

const statusValidation = () => {
  if (receipt.value.status === 'posted') {
    return true;
  }
  if (receipt.value.status === 'confirmed') {
    return true;
  }
  if (route.params.action === 'view') {
    return true;
  }
  if (receipt.value.status === 'cancelled') {
    return true;
  }
  return false;
};

const invoiceOptions = ref([{ text: '請選擇帳單', value: null, disabled: true }]);

const submit = async () => {
  try {
    receipt.value.status = 'draft';
    const result = await createReceipt(receipt.value);
    if (route.query.invoiceId && result) {
      // await postReceipt(result.id);
      const receiptData = await getReceipt(result.id);
      printReceiptData.value = receiptData;
      console.log('receiptData', printReceiptData.value);
      const invoiceData = await getInvoice(receiptData.invoiceId);
      printReceiptData.value.invoice = invoiceData;
      console.log('printReceiptData', printReceiptData.value);
      // await getInvoiceDetail(receiptData.invoiceId);
      // console.log('receiptData', receiptData);
      printReceipt(receiptData);
      showToast(bvToast, '確認收據成功', 'success');
      // router.push('/receipts?invoiceId=' + receipt.value.invoiceId);
    }

    showToast(bvToast, '新增收據成功', 'success');
    router.go(-1);
  } catch (error) {
    showToast(bvToast, '新增收據失敗 ' + error, 'danger');
  } finally {
    isPreviewMode.value = false;
  }
};

// const handlePreviewEdit = async () => {
//   try {
//     receipt.value.status = 'draft';
//     const result = await createReceipt(receipt.value);
//     if (route.query.invoiceId && result) {
//       await confirmReceipt(result.id);
//       // const receiptData = await getReceipt(result.id);
//       // printReceiptData.value = receiptData;
//       // const invoiceData = await getInvoice(receiptData.invoiceId);
//       // printReceiptData.value.invoice = invoiceData;
//       // console.log('printReceiptData', printReceiptData.value);
//       // // await getInvoiceDetail(receiptData.invoiceId);
//       // // console.log('receiptData', receiptData);
//       // printReceipt(receiptData);
//       // showToast(bvToast, '確認收據成功', 'success');
//       router.push('/receipts/' + result.id + '/edit');
//     }

//     showToast(bvToast, '新增收據成功', 'success');
//     router.go(-1);
//   } catch (error) {
//     showToast(bvToast, '新增收據失敗 ' + error, 'danger');
//   } finally {
//     isPreviewMode.value = false;
//   }
// };

const update = async () => {
  try {
    const result = await updateReceipt(route.params.id, receipt.value);
    if (result) {
      showToast(bvToast, '修改收據成功', 'success');
      rePrintReceipt();
      router.go(-1);
      // router.push('/receipts?invoiceId=' + receipt.value.invoiceId);
    }
  } catch (error) {
    showToast(bvToast, '修改收據失敗 ' + error, 'danger');
  }
};

const getInvoices = async () => {
  const result = await listInvoices();
  invoiceOptions.value = [
    { text: '請選擇帳單', value: null, disabled: true },
    ...result.records
      .filter(invoice => invoice.status === 'confirmed' || invoice.status === 'partial_paid')
      .map(invoice => ({
        text: invoice.referenceNumber,
        value: invoice.id,
      })),
  ];
};

const getInvoiceDetail = async id => {
  const result = await getInvoice(id);
  console.log(result);
  receipt.value.invoiceId = result.id;
  receipt.value.companyId = result.companyId;
  receipt.value.contactId = result.contactId;
  receipt.value.currency = result.currency;
  receipt.value.departmentType = result.departmentType;
  receipt.value.template = result.template;
  receipt.value.description = result.description;
  receipt.value.invoice = result;
  if (route.params.action !== 'view' && route.params.action !== 'edit') {
    receipt.value.totalAmount = result.remainAmount === 0 ? result.totalAmount : result.remainAmount;
  }
};

const methodOptions = [
  { text: '請選擇付款方法', value: null, disabled: true },
  { text: '現金 Cash', value: 'cash' },
  { text: '轉數快 FPS', value: 'fps' },
  { text: '支票 Cheque', value: 'cheque' },
  { text: '入票 Cheque Deposit', value: 'chequeDeposit' },
  { text: '銀行轉帳 Bank In', value: 'bankIn' },
  { text: '信用咭 Credit Card', value: 'creditCard' },
  { text: '匯款 Remittance', value: 'remittance' },
];

const onPostReceipt = async () => {
  const result = await confirmReceipt(route.params.id);
  if (result) {
    isOnPostReceipt.value = false;
    rePrintReceipt();
    showToast(bvToast, '發送收據成功', 'success');

    router.go(-1);
  }
};

const onCancelReceipt = async () => {
  const result = await cancelReceipt(route.params.id);
  if (result) {
    showToast(bvToast, '取消收據成功', 'success');
    router.go(-1);
  }
};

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
  draft: { variant: 'secondary', label: '待付款' },
  posted: { variant: 'info', label: '已發送' },
  confirmed: { variant: 'success', label: '已付款' },
  cancelled: { variant: 'danger', label: '已作廢' },
};

function printReceipt(receiptData) {
  // console.log('printReceiptData in function', receiptData);
  html2pdf(document.getElementById('element-to-convert'), {
    margin: 1,
    filename: receiptData.referenceNumber + '.pdf',
    pagebreak: { mode: 'avoid-all', before: '#page2el' },
    html2canvas: { scale: 4 },
    jsPDF: { unit: 'mm', format: 'a3', orientation: 'portrait' },
  });
}

const rePrintReceipt = async () => {
  const receiptData = await getReceipt(receipt.value.id);
  printReceiptData.value = receiptData;
  const invoiceData = await getInvoice(receiptData.invoiceId);
  printReceiptData.value.invoice = invoiceData;
  printReceipt(receiptData);
};

async function initializePage() {
  try {
    await getInvoices();
    if (route.params.id === 'create') {
      if (route.query.invoiceId) {
        await getInvoiceDetail(route.query.invoiceId);
      }
    } else {
      const result = await getReceipt(route.params.id);
      receipt.value = result;
      if (result.invoiceId) {
        await getInvoiceDetail(result.invoiceId);
      }
    }
  } catch (error) {
    console.error('初始化頁面失敗:', error);
    showToast(bvToast, '初始化頁面失敗，請稍後重试', 'danger');
  } finally {
    isLoading.value = false;
  }
}

onMounted(initializePage);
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
.receipt-preview-modal {
  --bs-modal-width: 90%; /* 自定義彈窗寬度（xl尺寸下可進一步擴展） */
}

.receipt-preview-modal .modal-body {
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
