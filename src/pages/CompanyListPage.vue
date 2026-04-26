<template>
  <b-container fluid class="py-4">
    <div class="mb-4 d-flex justify-content-between align-items-center w-100">
      <h4 class="mb-0">公司</h4>
      <div class="d-flex">
        <v-select
          v-model="selectedOption"
          :getOptionLabel="option => option.text"
          :reduce="option => option.value"
          :options="exportOptions"
        />
        <b-button variant="success" class="mr-2" @click="exportExcel">
          <b-icon class="mr-1" icon="file-earmark-excel" />
          <span>匯出</span>
        </b-button>
        <b-button variant="primary" @click="$router.push('/companies/create')">
          <b-icon class="mr-1" icon="plus" />
          <span>新增</span>
        </b-button>
      </div>
    </div>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="搜尋"></CardHeader>
      <b-form-group label="關鍵字">
        <b-input-group>
          <b-form-input v-model="filter" />
          <v-select
            class="w-50"
            v-model="selectedFilterOption"
            :getOptionLabel="option => option.text"
            :reduce="option => option.value"
            :options="filterOptions"
          />
        </b-input-group>
      </b-form-group>
    </b-card>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="列表">
        <b-form-group label="搜尋結果組合">
          <b-form-radio-group
            id="btn-radios-1"
            v-model="selectedfields"
            :options="options"
            button-variant="outline-primary"
            size="sm"
            name="radio-btn-outline"
            buttons
          ></b-form-radio-group>
        </b-form-group>
      </CardHeader>

      <b-table
        :sort-by.sync="sortBy"
        :sort-desc.sync="sortDesc"
        :fields="fields[selectedfields]"
        :items="items"
        :filter="filter"
        sort-icon-left
        striped
        empty-text="沒有找到符合條件的記錄"
      >
        <template #cell(actions)="data">
          <div class="d-flex" style="width: 250px">
            <b-button class="mr-2" variant="dark" size="sm" @click="$router.push(`/companies/${data.item.id}/view`)">
              <b-icon class="mr-1" icon="eye" />
              <span>查看</span>
            </b-button>
            <b-button class="mr-2" variant="warning" size="sm" @click="$router.push(`/companies/${data.item.id}/edit`)">
              <b-icon class="mr-1" icon="pencil" />
              <span>修改</span>
            </b-button>
            <b-button class="mr-2" variant="danger" size="sm" @click="deleteItem(data.item.id)">
              <b-icon class="mr-1" icon="trash" />
              <span>刪除</span>
            </b-button>
          </div>
        </template>
      </b-table>

      <div class="d-flex justify-content-between align-items-center mt-3">
        <b-form-group label="每頁顯示" label-cols="auto" class="mb-0">
          <b-form-select v-model="perPage" :options="[10, 20, 50, 100]" size="sm" style="width: 100px"></b-form-select>
        </b-form-group>
        <div>
          <span class="mr-3">共 {{ rows }} 條記錄</span>
          <b-pagination
            v-model="currentPage"
            :total-rows="rows"
            :per-page="perPage"
            :limit="5"
            align="center"
          ></b-pagination>
        </div>
      </div>
    </b-card>

    <DeleteModal :itemId="itemId" title="刪除公司" message="確定要刪除此公司嗎？" @deleteItem="removeItem" />
  </b-container>
</template>

<script setup>
import { listContacts } from '@/api/contact';
import { deleteCompany, listCompanies, listCompaniesByKey } from '@/api/contact/company';
import { useListPage } from '@/composables/useListPage';
import fieldTitleMap from '@/utils/fieldTitleMap';
import { computed, ref, watch } from 'vue';
import * as XLSX from 'xlsx';

const selectedfields = ref(0);
const options = ref([
  { text: 'CA/CL', value: 0 },
  { text: 'Call', value: 1 },
  { text: 'CB', value: 2 },
]);

const selectedFilterOption = ref(null);
const filterOptions = [
  { value: null, text: '請選擇搜尋關鍵詞' },
  { value: 'fileName=&contactNameZh', text: '人名中' },
  { value: 'fileName=&contactNameEn', text: '人名英' },
  { value: 'fileName=&contactPhoneNumber', text: '電話' },
  { value: 'fileNumber', text: '檔案號碼 File No.' },
  { value: 'nameZh', text: '公司名 中' },
  { value: 'nameEn', text: '公司名 英' },
  { value: 'fileName=&contactIdCard', text: '身份證號碼' },
  { value: 'fileName=&contactPassportNumber', text: '護照號碼' },
  { value: 'serviceNumber', text: '商務號碼 Service No.' },
  { value: 'groupOrAgentNumber', text: '組別 / 中介編號' },
  { value: 'fileName=&ubiNumber', text: 'UBI / 商業登記證號碼' },
  { value: 'fileName=&companyRegistrationNumber', text: '公司註冊編號CI NO.' },
  { value: 'fileName=&callNumber', text: '接聽號碼 Call No.' },
];

const fields = [
  [
    { key: 'fileNumber', label: 'File No.', thStyle: 'width: 10%;' },
    { key: 'serviceNumber', label: 'Service No.', thStyle: 'width: 10%;' },
    { key: 'nameZh', label: '公司中文名', thStyle: 'width: 10%' },
    { key: 'nameEn', label: '公司英文名', thStyle: 'width:10%' },
    { key: 'extra.info.team', label: '組別', thStyle: 'width:10%' },
    { key: 'extra.info.companyStatus', label: '狀況', thStyle: 'width:5%' },
    { key: 'extra.info.fileType', label: '檔案類別', thStyle: 'width:5%' },
    { key: 'extra.service.secretarialServices.status', label: '秘書服務', thStyle: 'width:10%' },
    { key: 'extra.info.ubiNumber', label: 'UBI', thStyle: 'width:10%' },
    { key: 'extra.info.establishmentYear', label: '成立年份', thStyle: 'width:5%' },
    { key: 'extra.info.establishmentMonth', label: '成立月份', thStyle: 'width:5%' },
    { key: 'extra.info.establishmentDate', label: '成立日期', thStyle: 'width:5%' },
    { key: 'actions', label: '操作', thStyle: 'width: 10%', stickyColumn: true },
  ],
  [
    { key: 'fileNumber', label: 'File No.', thStyle: 'width:10%' },
    { key: 'serviceNumber', label: 'Service No.', thStyle: 'width:10%' },
    { key: 'nameZh', label: '公司中文名', thStyle: 'width: 10%' },
    { key: 'nameEn', label: '公司英文名', thStyle: 'width:10%' },
    { key: 'extra.virtualCall.callNumber', label: '接聽號碼 Call No.', thStyle: 'width:10%' },
    { key: 'extra.virtualCall.callName', label: 'Call Name', thStyle: 'width:10%' },
    { key: 'extra.virtualCall.answeringMethod', label: '接聽方式', thStyle: 'width:10%' },
    { key: 'extra.virtualCall.callForwarding', label: '轉駁', thStyle: 'width:10%' },
    { key: 'extra.virtualCall.voicemail', label: '留言', thStyle: 'width:10%' },
    { key: 'extra.virtualCall.callRemark', label: 'Call Remark', thStyle: 'width:10%' },
    { key: 'actions', label: '操作', thStyle: 'width: 10%', stickyColumn: true },
  ],
  [
    { key: 'fileNumber', label: 'File No.', thStyle: 'width:10%' },
    { key: 'serviceNumber', label: 'Service No.', thStyle: 'width:10%' },
    { key: 'nameZh', label: '公司中文名', thStyle: 'width: 10%' },
    { key: 'nameEn', label: '公司英文名', thStyle: 'width:10%' },
    { key: 'extra.info.team', label: '組別', thStyle: 'width:10%' },
    { key: 'extra.info.companyStatus', label: '狀況', thStyle: 'width:10%' },
    { key: 'groupOrAgentNumber', label: '組別中介編號', thStyle: 'width:10%' },
    { key: 'extra.info.ubiNumber', label: 'UBI', thStyle: 'width:10%' },
    { key: 'actions', label: '操作', thStyle: 'width: 10%', stickyColumn: true },
  ],
];

const listApi = computed(() => {
  return async (page, limit, keyword) => {
    if (selectedFilterOption.value) {
      return await listCompaniesByKey(selectedFilterOption.value, keyword, page, limit);
    } else {
      return await listCompanies(page, limit, keyword);
    }
  };
});

const { currentPage, fetchItems, perPage, rows, sortBy, sortDesc, filter, items, itemId, deleteItem, removeItem } =
  useListPage(listApi.value, deleteCompany, '刪除成功', '刪除失敗', null, null, null, { key: selectedFilterOption });

const selectedOption = ref(null);
const exportOptions = [
  { value: null, text: '全部' },
  { value: 'P1', text: 'P1.公司資料' },
  { value: 'P3', text: 'P3.盡職審查' },
  { value: 'P4', text: 'P4.商務服務' },
  { value: 'P5', text: 'P5.Stop Details' },
  { value: 'P6', text: 'P6.電話服務' },
];

const optionFields = {
  null: [
    'fileNumber',
    'serviceNumber',
    'fileDate',
    'groupOrAgentNumber',
    'nameZh',
    'nameEn',
    'createdAt',
    'id',
    'updatedAt',
    'extra.remark',
    'extra.info',
    'extra.service',
    'extra.kyc',
    'extra.other',
    'extra.stopPlan',
    'extra.virtualCall',
    'extra.virtualOffice',
    'contacts',
    'structures',
    'extra.branches',
    'extra.logs',
  ],
  P1: [
    'fileNumber',
    'serviceNumber',
    'fileDate',
    'groupOrAgentNumber',
    'nameZh',
    'nameEn',
    'extra.info',
    'extra.service',
    'extra.branches',
    'contacts',
    'structures',
    'extra.logs',
  ],
  P3: ['fileNumber', 'serviceNumber', 'extra.kyc'],
  P4: ['fileNumber', 'serviceNumber', 'extra.virtualOffice', 'extra.servicedOffice'],
  P5: ['fileNumber', 'serviceNumber', 'extra.stopPlan'],
  P6: ['fileNumber', 'serviceNumber', 'extra.virtualCall'],
};

const flattenKeys = (object, initialPathPrefix = '') => {
  if (object === null || object === undefined) {
    return { [initialPathPrefix]: '' };
  }
  if (typeof object !== 'object') {
    return { [initialPathPrefix]: object };
  }
  if (Array.isArray(object)) {
    return object.reduce((acc, item, index) => {
      const newPrefix = initialPathPrefix ? `${initialPathPrefix}[${index}]` : `[${index}]`;
      Object.assign(acc, flattenKeys(item, newPrefix));
      return acc;
    }, {});
  }
  return Object.keys(object).reduce((acc, key) => {
    const newPrefix = initialPathPrefix ? `${initialPathPrefix}.${key}` : key;
    Object.assign(acc, flattenKeys(object[key], newPrefix));
    return acc;
  }, {});
};

const loadAllCompanies = async (filterVal, filterType, perPage = 100) => {
  let page = 1;
  const allCompanies = [];
  while (true) {
    try {
      const result = filterType
        ? await listCompaniesByKey(filterType, filterVal, page, perPage)
        : await listCompanies(page, perPage, filterVal);
      allCompanies.push(...result.records);
      if (result.records.length < perPage) break;
      page++;
    } catch (error) {
      console.error('加载数据失败：', error);
      break;
    }
  }
  return allCompanies;
};

const flattenCompanyData = company => {
  const flatData = flattenKeys(company);
  return flatData;
};

const getDynamicArrayTitle = fieldName => {
  const arrayFieldReg = /^(?:extra\.)?(\w+)\[(\d+)\]\.(.+)$/;
  const matchResult = fieldName.match(arrayFieldReg);
  if (!matchResult) return null;

  const [, arrayName, index, baseField] = matchResult;
  const arrayConfig = fieldTitleMap.arrays[arrayName];
  if (!arrayConfig || !arrayConfig[baseField]) return fieldName;

  const arrayAlias = {
    contacts: '聯絡人',
    structures: '結構',
    branches: '分支',
    logs: '日誌',
  };
  const arrayChineseName = arrayAlias[arrayName] || arrayName;
  return `${arrayChineseName}${parseInt(index) + 1}-${arrayConfig[baseField]}`;
};

const getSortedHeaders = (flattenedCompanies, selectedFields) => {
  const allRawHeaders = flattenedCompanies.reduce((acc, company) => {
    const validKeys = Object.keys(company).filter(
      key => selectedFields.some(field => key.startsWith(field)) || selectedFields.length === 0
    );
    validKeys.forEach(key => !acc.includes(key) && acc.push(key));
    return acc;
  }, []);

  const sortedRawHeaders = allRawHeaders.sort((a, b) => {
    const baseOrder = ['fileNumber', 'serviceNumber', 'fileDate', 'groupOrAgentNumber', 'nameZh', 'nameEn'];
    const indexA = baseOrder.indexOf(a);
    const indexB = baseOrder.indexOf(b);
    if (indexA !== -1 && indexB !== -1) return indexA - indexB;
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    return a.localeCompare(b);
  });

  return sortedRawHeaders.map(rawHeader => {
    const dynamicTitle = getDynamicArrayTitle(rawHeader);
    if (dynamicTitle) return dynamicTitle;
    return fieldTitleMap[rawHeader] || rawHeader;
  });
};

const generateExportRows = (flattenedCompanies, sortedHeaders, sortedRawHeaders) => {
  return flattenedCompanies.map(company => {
    return sortedRawHeaders.map(rawField => {
      return company[rawField] !== undefined && company[rawField] !== null ? company[rawField] : '';
    });
  });
};

const generateAndDownloadExcel = (sortedHeaders, exportRows, exportOption) => {
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.aoa_to_sheet([sortedHeaders, ...exportRows]);
  const sheetName = exportOption === 'P2' ? 'Contact Data' : 'Company Data';
  const fileName = exportOption === 'P2' ? 'contact_data.xlsx' : 'company_data.xlsx';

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
};

const exportExcel = async () => {
  try {
    const filterVal = filter.value;
    const filterType = selectedFilterOption.value;
    const exportOption = selectedOption.value;
    const selectedFields = optionFields[exportOption] || [];

    const allCompanies = await loadAllCompanies(filterVal, filterType);
    if (!allCompanies.length) {
      alert('無數據可導出');
      return;
    }

    const flattenedCompanies = allCompanies.map(flattenCompanyData);
    const allRawHeaders = flattenedCompanies.reduce((acc, company) => {
      const validKeys = Object.keys(company).filter(
        key => selectedFields.some(field => key.startsWith(field)) || selectedFields.length === 0
      );
      validKeys.forEach(key => !acc.includes(key) && acc.push(key));
      return acc;
    }, []);
    const sortedRawHeaders = allRawHeaders.sort((a, b) => {
      const baseOrder = ['fileNumber', 'serviceNumber', 'fileDate', 'groupOrAgentNumber', 'nameZh', 'nameEn'];
      const indexA = baseOrder.indexOf(a);
      const indexB = baseOrder.indexOf(b);
      if (indexA !== -1 && indexB !== -1) return indexA - indexB;
      if (indexA !== -1) return -1;
      if (indexB !== -1) return 1;
      return a.localeCompare(b);
    });
    const sortedHeaders = sortedRawHeaders.map(rawHeader => {
      const dynamicTitle = getDynamicArrayTitle(rawHeader);
      return dynamicTitle || fieldTitleMap[rawHeader] || rawHeader;
    });

    const exportRows = generateExportRows(flattenedCompanies, sortedHeaders, sortedRawHeaders);
    generateAndDownloadExcel(sortedHeaders, exportRows, exportOption);
  } catch (error) {
    console.error('匯出 Excel 時出錯：', error);
    alert('匯出失敗，請稍後重試');
  }
};

watch(selectedFilterOption, () => {
  currentPage.value = 1;
  fetchItems();
});

sortBy.value = 'nameZh';
fetchItems();
</script>
