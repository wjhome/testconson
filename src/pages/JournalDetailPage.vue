<template>
  <b-container v-if="journal" fluid class="py-4">
    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="基本"></CardHeader>
      <b-row>
        <b-col cols="12">
          <b-form-group label="公司中文名">
            <b-form-input :value="journal.company?.nameZh" readonly></b-form-input>
          </b-form-group>
          <b-form-group label="公司英文名">
            <b-form-input :value="journal.company?.nameEn" readonly></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="備註">
            <b-form-textarea v-model="journal.remark" />
          </b-form-group>
        </b-col>
      </b-row>
      <b-row>
        <b-col cols="12">
          <b-form-group label="結餘">
            <b-form-input :value="journal.balance" type="number" readonly />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>
    <b-card class="mb-4 bg-light border-0" v-if="$route.params.id !== 'create'">
      <CardHeader title="項目">
        <b-button v-if="$route.params.action != 'view'" variant="primary" @click="showItemModal">
          <b-icon class="mr-1" icon="plus" />
          <span>新增項目</span>
        </b-button>
      </CardHeader>
      <div style="max-height: 500px; overflow-y: auto; position: relative">
        <b-table
          striped
          stickyHeader
          sticky-header-offset="0"
          :noCollapse="false"
          hover
          :items="journalItems"
          :fields="fields"
          :per-page="100"
          style="position: relative"
        >
          <template #cell(actions)="data">
            <div class="d-flex" style="width: 160px">
              <b-button class="mr-2" variant="warning" size="sm" @click="editItem(data)">
                <b-icon class="mr-1" icon="pencil" />
                <span>修改</span>
              </b-button>
              <b-button class="mr-2" variant="danger" size="sm" @click="removeitem(data.item.id)">
                <b-icon class="mr-1" icon="trash" />
                <span>刪除</span>
              </b-button>
            </div>
          </template>
        </b-table>
      </div>
    </b-card>

    <JournalItemModal
      :item="selectedItem"
      :index="itemIndex"
      :journalId="journal.id"
      @addJournalItem="addJournalItem"
      @updateJournalItem="updateJournalItem"
    />
  </b-container>
</template>

<script setup>
import { getCompany } from '@/api/contact/company';
import { createJournal, listJournalsByKey, updateJournal } from '@/api/journal';
import { deleteJournalItem, listJournalItemsByKey } from '@/api/journal/journalItem';
import JournalItemModal from '@/components/modals/JournalItemModal.vue';
import { useBvModal } from '@/composables/bvModal';
import { useApiStore } from '@/store/';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router/composables';
import { useRouter } from 'vue-router/composables';
import * as XLSX from 'xlsx';

import fieldTitleMap from '../utils/fieldTitleMap';

const apiStore = useApiStore();

const router = useRouter();
const route = useRoute();

const bvModal = useBvModal();
const contactOptions = ref([]);
const companyOptions = ref([]);
const selectedItem = ref({});
const itemIndex = ref(-1);

const fields = [
  { key: 'branch', label: 'Branch', sortable: true },
  { key: 'issueDate', label: 'Date', sortable: true, thStyle: 'min-width: 150px' },
  { key: 'type', label: 'Type', sortable: true, thStyle: 'min-width: 150px' },
  { key: 'description', label: 'Description', sortable: true, thStyle: 'min-width: 300px' },
  { key: 'deposit', label: 'Deposit', sortable: true },
  { key: 'expense', label: 'Expense', sortable: true },
  { key: 'handledBy', label: 'Handled_By', sortable: true },
  { key: 'remarks', label: 'Remarks', sortable: true, thStyle: 'min-width: 300px' },
  { key: 'actions', label: '操作', thStyle: 'max-width: 300px', stickyColumn: true },
];
const journal = ref({});

const journalItems = ref([]);

const submit = async () => {
  const body = journal.value;
  await apiStore.handleApiCall(() => createJournal(body), '新增交易按金成功', '新增交易按金失敗');
  router.push('/journals');
};

const update = async () => {
  const updateJournalItemBody = {
    companyId: journal.value.companyId,
    remark: journal.value.remark,
  };

  await apiStore.handleApiCall(
    () => updateJournal(journal.value.id, updateJournalItemBody),
    '修改交易按金成功',
    '修改交易按金失敗'
  );
};

const showItemModal = () => {
  bvModal.show('journal-item-modal');
  selectedItem.value = {};
  itemIndex.value = -1;
};

const addJournalItem = async () => {
  const itemsResult = await listJournalItemsByKey('journalId', journal.value.id);
  bvModal.hide('journal-item-modal');
  selectedItem.value = {};
  journalItems.value = itemsResult.records;
  await fetchJournal();
};

const updateJournalItem = async () => {
  const itemsResult = await listJournalItemsByKey('journalId', journal.value.id);
  bvModal.hide('journal-item-modal');
  selectedItem.value = {};
  itemIndex.value = -1;
  journalItems.value = itemsResult.records;
  await fetchJournal();
};

const editItem = data => {
  selectedItem.value = data.item;
  itemIndex.value = data.index;
  bvModal.show('journal-item-modal');
};

const removeitem = async id => {
  await apiStore.handleApiCall(() => deleteJournalItem(id), '刪除項目成功', '刪除項目失敗');
  const itemsResult = await listJournalItemsByKey('journalId', journal.value.id);
  journalItems.value = itemsResult.records;
  await fetchJournal();
};

// ---------------------- 导出Excel相关配置（支持所有journalItems） ----------------------
// 1. 固定基础字段（journal + company 相关）
const FIXED_FIELDS = [
  'journal.id',
  'journal.companyId',
  'journal.deposit',
  'journal.expense',
  'journal.balance',
  'journal.remark',
  'journal.createdAt',
  'journal.updatedAt',
  'journal.company.id',
  'journal.company.fileDate',
  'journal.company.serviceNumber',
  'journal.company.fileNumber',
  'journal.company.groupOrAgentNumber',
  'journal.company.nameZh',
  'journal.company.nameEn',
];

// 2. 固定基础字段的中文标题映射
const FIXED_FIELD_TO_CN = {
  'journal.id': '交易按金ID',
  'journal.companyId': '公司ID',
  'journal.deposit': '交易按金-存款',
  'journal.expense': '交易按金-支出',
  'journal.balance': '交易按金-結餘',
  'journal.remark': '交易按金-備註',
  'journal.createdAt': '交易按金-建立時間',
  'journal.updatedAt': '交易按金-更新時間',
  'journal.company.id': '公司-ID',
  'journal.company.fileDate': '公司-檔案日期',
  'journal.company.serviceNumber': '公司-商務號碼',
  'journal.company.fileNumber': '公司-檔案號碼',
  'journal.company.groupOrAgentNumber': '公司-組別/中介編號',
  'journal.company.nameZh': '公司-中文名',
  'journal.company.nameEn': '公司-英文名',
};

// 3. 单个journalItem的字段模板
const ITEM_FIELD_TEMPLATES = [
  'id',
  'journalId',
  'branch',
  'issueDate',
  'type',
  'description',
  'deposit',
  'expense',
  'balance',
  'remarks',
  'handledBy',
  'createdAt',
  'updatedAt',
];

// 4. 单个journalItem字段的中文标题模板
const ITEM_FIELD_TO_CN = {
  id: 'ID',
  journalId: '交易按金ID',
  branch: '分支',
  issueDate: '日期',
  type: '類型',
  description: '描述',
  deposit: '存款',
  expense: '支出',
  balance: '結餘',
  remarks: '備註',
  handledBy: '處理人',
  createdAt: '建立時間',
  updatedAt: '更新時間',
};

// 导出Excel核心函数
const exportJournalExcel = async () => {
  try {
    // 检查核心数据是否存在
    if (!journal.value.id || !journalItems.value.length) {
      alert('無交易按金數據可導出');
      return;
    }

    // 动态生成目标字段和中文标题（按实际journalItems数量）
    let dynamicTargetFields = [];
    let dynamicFieldToCn = {};

    journalItems.value.forEach((_, index) => {
      const itemSeq = index + 1; // 项目序号从1开始（用户友好）
      ITEM_FIELD_TEMPLATES.forEach(field => {
        const targetField = `journalItems[${index}].${field}`;
        const cnTitle = `交易項目${itemSeq}-${ITEM_FIELD_TO_CN[field]}`;
        dynamicTargetFields.push(targetField);
        dynamicFieldToCn[targetField] = cnTitle;
      });
    });

    // 合并固定字段和动态字段（固定在前，项目字段在后）
    const TARGET_EXPORT_FIELDS = [...FIXED_FIELDS, ...dynamicTargetFields];
    const FIELD_TO_CN_TITLE = { ...FIXED_FIELD_TO_CN, ...dynamicFieldToCn };

    // 数据扁平化工具函数（处理所有层级和数组）
    const flattenKeys = (object, initialPathPrefix = '') => {
      if (object === null || object === undefined) return { [initialPathPrefix]: '' };
      if (typeof object !== 'object') return { [initialPathPrefix]: object };

      // 处理journalItems数组（所有元素都扁平化）
      if (Array.isArray(object) && initialPathPrefix === 'journalItems') {
        let result = {};
        object.forEach((item, index) => {
          const itemPrefix = `${initialPathPrefix}[${index}]`;
          Object.assign(result, flattenKeys(item, itemPrefix));
        });
        return result;
      }

      // 处理普通对象（journal、company）
      return Object.keys(object).reduce((acc, key) => {
        const newPrefix = initialPathPrefix ? `${initialPathPrefix}.${key}` : key;
        const isTargetRelated = TARGET_EXPORT_FIELDS.some(target => target.startsWith(newPrefix));
        if (isTargetRelated) Object.assign(acc, flattenKeys(object[key], newPrefix));
        return acc;
      }, {});
    };

    // 扁平化所有数据
    const flatJournal = flattenKeys(journal.value, 'journal');
    const flatJournalItems = flattenKeys(journalItems.value, 'journalItems');
    const mergedData = { ...flatJournal, ...flatJournalItems };

    // 生成表头和数据行
    const sortedHeaders = TARGET_EXPORT_FIELDS.map(field => FIELD_TO_CN_TITLE[field] || field);
    const exportRow = TARGET_EXPORT_FIELDS.map(field => {
      return mergedData[field] !== undefined && mergedData[field] !== null ? mergedData[field] : '';
    });
    const exportRows = [exportRow];

    // 下载Excel文件
    const companyName = journal.value.company?.nameZh || '未命名公司';
    const fileName = `${companyName}_交易按金數據（共${journalItems.value.length}項）.xlsx`;
    const sheetName = '交易按金明細';

    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.aoa_to_sheet([sortedHeaders, ...exportRows]);

    // 调整列宽（优化显示效果）
    const wscols = TARGET_EXPORT_FIELDS.map(() => ({ wch: 15 }));
    worksheet['!cols'] = wscols;

    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('匯出交易按金Excel時出錯：', error);
    alert('匯出失敗，請稍後重試');
  }
};

defineExpose({
  update,
  exportJournalExcel,
});

const fetchJournal = async () => {
  const result = await listJournalsByKey('companyId', route.params.id);
  if (result.records.length > 0) {
    journal.value = result.records[0];
    const itemsResult = await listJournalItemsByKey('journalId', journal.value.id);
    journalItems.value = itemsResult.records;
  } else {
    journal.value = {};
  }
};

onMounted(async () => {
  await fetchJournal();
  // await getContact(route.params.id);
});

// onMounted(async () => {
//   const result = await listJournalsByKey('companyId', route.params.id);
//   journal.value = result.records[0];
//   if (result.records.length > 0) {
//     const itemsResult = await listJournalItemsByKey('journalId', journal.value.id);
//     journalItems.value = itemsResult.records;
//   }
// });
</script>

<style scoped>
/* 全局卡片样式：增强层次感和间距 */
.card-custom {
  border-radius: 8px !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08) !important;
  padding: 20px;
  transition: all 0.3s ease;
}

.card-custom:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1) !important;
}

/* 卡片头部：优化标题和按钮布局 */
.card-header-custom {
  padding: 15px 0;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 20px;
}

.header-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.button-group {
  display: flex;
  gap: 10px;
}

/* 按钮样式：增强交互反馈和视觉区分 */
.btn-custom {
  border-radius: 6px !important;
  padding: 8px 16px !important;
  font-size: 14px !important;
  font-weight: 500 !important;
  transition: all 0.2s ease !important;
  cursor: pointer;
}

.btn-custom:hover {
  transform: translateY(-2px);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.btn-custom:active {
  transform: translateY(0);
}

.primary-btn {
  background-color: #4299e1 !important;
  border-color: #4299e1 !important;
}

.primary-btn:hover {
  background-color: #3182ce !important;
  border-color: #3182ce !important;
}

.success-btn {
  background-color: #48bb78 !important;
  border-color: #48bb78 !important;
}

.success-btn:hover {
  background-color: #38a169 !important;
  border-color: #38a169 !important;
}

.warning-btn {
  background-color: #ed8936 !important;
  border-color: #ed8936 !important;
}

.warning-btn:hover {
  background-color: #dd6b20 !important;
  border-color: #dd6b20 !important;
}

.danger-btn {
  background-color: #e53e3e !important;
  border-color: #e53e3e !important;
}

.danger-btn:hover {
  background-color: #c53030 !important;
  border-color: #c53030 !important;
}

.btn-sm {
  padding: 4px 10px !important;
  font-size: 12px !important;
}

/* 表单样式：优化输入体验和可读性 */
.form-group-custom {
  margin-bottom: 20px !important;
}

.form-input-custom {
  border-radius: 6px !important;
  padding: 10px 12px !important;
  border: 1px solid #dee2e6 !important;
  font-size: 14px !important;
  transition: all 0.2s ease !important;
}

.form-input-custom:read-only {
  background-color: #f8f9fa !important;
  color: #666 !important;
}

.form-input-custom:focus {
  border-color: #4299e1 !important;
  box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.1) !important;
  outline: none !important;
}

.form-textarea-custom {
  border-radius: 6px !important;
  padding: 10px 12px !important;
  border: 1px solid #dee2e6 !important;
  font-size: 14px !important;
  min-height: 100px !important;
  resize: vertical !important;
  transition: all 0.2s ease !important;
}

.form-textarea-custom:focus {
  border-color: #4299e1 !important;
  box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.1) !important;
  outline: none !important;
}

/* 表格样式：提升可读性和交互体验 */
.table-custom {
  border-radius: 8px !important;
  overflow: hidden !important;
  border: 1px solid #f0f0f0 !important;
}

.table-custom thead th {
  background-color: #f8f9fa !important;
  font-weight: 600 !important;
  color: #333 !important;
  border-bottom: 2px solid #dee2e6 !important;
  padding: 12px 15px !important;
}

.table-custom tbody tr {
  transition: background-color 0.2s ease !important;
}

.table-custom tbody tr:hover {
  background-color: #fafafa !important;
}

.table-custom tbody td {
  padding: 12px 15px !important;
  vertical-align: middle !important;
  border-bottom: 1px solid #f0f0f0 !important;
}

/* 模态框样式：优化弹窗体验 */
.modal-custom {
  border-radius: 8px !important;
  overflow: hidden !important;
}

/* 响应式适配：小屏幕优化 */
@media (max-width: 768px) {
  .button-group {
    flex-wrap: wrap;
  }

  .btn-custom {
    width: 100%;
    margin-bottom: 8px !important;
  }

  .btn-custom.ml-2 {
    margin-left: 0 !important;
  }

  .table-custom {
    font-size: 12px !important;
  }

  .table-custom thead th,
  .table-custom tbody td {
    padding: 8px 10px !important;
  }
}

:deep(.table thead th) {
  position: sticky !important;
  top: 0 !important;
  z-index: 10 !important;
  background-color: #f8f9fa !important; /* 表头背景色，与内容区分 */
}
</style>
