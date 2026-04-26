<template>
  <b-container fluid style="position: absolute; left: 0; width: 100vw; height: 100vh; overflow-x: scroll">
    <b-card class="mb-4 bg-light border-0" style="width: 100%">
      <CardHeader title="盡職審查資料"></CardHeader>
      <b-table-simple hover small responsive>
        <colgroup>
          <col />
        </colgroup>
        <colgroup>
          <col />
          <col />
          <col />
        </colgroup>
        <colgroup>
          <col />
          <col />
          <col />
        </colgroup>
        <colgroup>
          <col />
          <col />
          <col />
        </colgroup>
        <b-thead>
          <b-tr>
            <b-th></b-th>
            <b-th variant="primary" colspan="3">CL </b-th>
            <b-th variant="warning" colspan="3">CB </b-th>
            <b-th variant="success" colspan="3">CA </b-th>
          </b-tr>
          <b-tr>
            <b-th style="width: 180px"></b-th>
            <b-th variant="primary">紀錄</b-th>
            <b-th variant="primary">狀態</b-th>
            <b-th variant="primary">Date</b-th>
            <b-th variant="warning">紀錄</b-th>
            <b-th variant="warning">狀態</b-th>
            <b-th variant="warning">Date</b-th>
            <b-th variant="success">紀錄</b-th>
            <b-th variant="success">狀態</b-th>
            <b-th variant="success">Date</b-th>
          </b-tr>
        </b-thead>
        <b-tbody>
          <template v-for="item in info">
            <b-tr>
              <b-th>{{ item.label }}</b-th>
              <template v-for="type in ['cl', 'cb', 'ca']">
                <b-td :variant="type === 'cl' ? 'primary' : type === 'cb' ? 'warning' : 'success'">
                  <b-form-input
                    :disabled="$route.params.action == 'view' || (role.departmentType !== type && !role.isAdmin)"
                    v-model="kyc[type].info[item.key].content"
                    class="mb-2"
                    @input="updateValue(`${type}.info.${item.key}.content`, $event)"
                    style="width: 250px"
                  ></b-form-input>
                </b-td>
                <b-td :variant="type === 'cl' ? 'primary' : type === 'cb' ? 'warning' : 'success'">
                  <v-select
                    :disabled="$route.params.action == 'view' || (role.departmentType !== type && !role.isAdmin)"
                    v-model="kyc[type].info[item.key].status"
                    class="mb-2"
                    @input="updateValue(`${type}.info.${item.key}.status`, $event)"
                    :options="kycInfoStatusOptions"
                    style="width: 130px"
                  ></v-select>
                </b-td>
                <b-td :variant="type === 'cl' ? 'primary' : type === 'cb' ? 'warning' : 'success'">
                  <b-form-datepicker
                    :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
                    reset-button
                    placeholder=""
                    :disabled="$route.params.action == 'view' || (role.departmentType !== type && !role.isAdmin)"
                    style="width: 180px"
                    v-model="kyc[type].info[item.key].date"
                    class="mb-2"
                    @input="updateValue(`${type}.info.${item.key}.date`, $event)"
                  ></b-form-datepicker>
                </b-td>
              </template>
            </b-tr>
          </template>
        </b-tbody>
      </b-table-simple>
    </b-card>
    <b-card>
      <CardHeader title="審核結果記錄:"></CardHeader>

      <b-table-simple hover small responsive>
        <colgroup>
          <col />
        </colgroup>
        <colgroup>
          <col />
        </colgroup>
        <colgroup>
          <col />
        </colgroup>
        <colgroup>
          <col />
        </colgroup>
        <b-thead>
          <b-tr>
            <b-th></b-th>
            <b-th variant="primary">CL </b-th>
            <b-th variant="warning">CB </b-th>
            <b-th variant="success">CA </b-th>
          </b-tr>
        </b-thead>
        <b-tbody>
          <template v-for="item in result">
            <b-tr>
              <b-th>{{ item.label }}</b-th>
              <template v-for="type in ['cl', 'cb', 'ca']">
                <b-td :variant="type === 'cl' ? 'primary' : type === 'cb' ? 'warning' : 'success'">
                  <b-form-input
                    :disabled="$route.params.action == 'view' || (role.departmentType !== type && !role.isAdmin)"
                    v-model="kyc[type].result[item.key]"
                    class="mb-2"
                    @input="updateValue(`${type}.result.${item.key}`, $event)"
                  ></b-form-input>
                </b-td>
              </template>
            </b-tr>
          </template>
        </b-tbody>
      </b-table-simple>
    </b-card>
  </b-container>
</template>

<script setup>
import { globalStore, userLogin } from '@/store/';
import { storeToRefs } from 'pinia';
import { ref } from 'vue';

const user = userLogin();
const { staff } = storeToRefs(user);
const role = ref(staff.value.role);

const { kycInfoStatusOptions } = globalStore();
const props = defineProps({
  kyc: {
    type: Object,
    default: () => ({
      cb: {
        info: {
          survey: {
            date: '',
            content: '',
            status: '',
          },
          declaration: {
            date: '',
            content: '',
            status: '',
          },
          idCard: {
            date: '',
            content: '',
            status: '',
          },
          certification: {
            date: '',
            content: '',
            status: '',
          },
          brCertificate: {
            date: '',
            content: '',
            status: '',
          },
          authorizationLetter: {
            date: '',
            content: '',
            status: '',
          },
          meetingRecords: {
            date: '',
            content: '',
            status: '',
          },
          addressProof: {
            date: '',
            content: '',
            status: '',
          },
          nnc1OrNar1: {
            date: '',
            content: '',
            status: '',
          },
          bviOrHolding: {
            date: '',
            content: '',
            status: '',
          },
          otherDocuments: {
            date: '',
            content: '',
            status: '',
          },
          search: {
            date: '',
            content: '',
            status: '',
          },
          ic: {
            date: '',
            content: '',
            status: '',
          },
        },
        result: {
          clientActivityRecord: '',
          clientSourceRiskLevel: '',
          businessRiskLevel: '',
          frequentMonitoring: '',
          searchDate: '',
          reviewer: '',
        },
      },
      ca: {
        info: {
          survey: {
            date: '',
            content: '',
            status: '',
          },
          declaration: {
            date: '',
            content: '',
            status: '',
          },
          idCard: {
            date: '',
            content: '',
            status: '',
          },
          certification: {
            date: '',
            content: '',
            status: '',
          },
          brCertificate: {
            date: '',
            content: '',
            status: '',
          },
          authorizationLetter: {
            date: '',
            content: '',
            status: '',
          },
          meetingRecords: {
            date: '',
            content: '',
            status: '',
          },
          addressProof: {
            date: '',
            content: '',
            status: '',
          },
          nnc1OrNar1: {
            date: '',
            content: '',
            status: '',
          },
          bviOrHolding: {
            date: '',
            content: '',
            status: '',
          },
          otherDocuments: {
            date: '',
            content: '',
            status: '',
          },
          search: {
            date: '',
            content: '',
            status: '',
          },
          ic: {
            date: '',
            content: '',
            status: '',
          },
        },
        result: {
          clientActivityRecord: '',
          clientSourceRiskLevel: '',
          businessRiskLevel: '',
          frequentMonitoring: '',
          searchDate: '',
          reviewer: '',
        },
      },
      cl: {
        info: {
          survey: {
            date: '',
            content: '',
            status: '',
          },
          declaration: {
            date: '',
            content: '',
            status: '',
          },
          idCard: {
            date: '',
            content: '',
            status: '',
          },
          certification: {
            date: '',
            content: '',
            status: '',
          },
          brCertificate: {
            date: '',
            content: '',
            status: '',
          },
          authorizationLetter: {
            date: '',
            content: '',
            status: '',
          },
          meetingRecords: {
            date: '',
            content: '',
            status: '',
          },
          addressProof: {
            date: '',
            content: '',
            status: '',
          },
          nnc1OrNar1: {
            date: '',
            content: '',
            status: '',
          },
          bviOrHolding: {
            date: '',
            content: '',
            status: '',
          },
          otherDocuments: {
            date: '',
            content: '',
            status: '',
          },
          search: {
            date: '',
            content: '',
            status: '',
          },
          ic: {
            date: '',
            content: '',
            status: '',
          },
        },
        result: {
          clientActivityRecord: '',
          clientSourceRiskLevel: '',
          businessRiskLevel: '',
          frequentMonitoring: '',
          searchDate: '',
          reviewer: '',
        },
      },
    }),
  },
});

const info = [
  { label: '問卷', key: 'survey' },
  { label: '聲明', key: 'declaration' },
  { label: '身份證', key: 'idCard' },
  { label: '認證', key: 'certification' },
  { label: '商業登記證', key: 'brCertificate' },
  { label: '授權書', key: 'authorizationLetter' },
  { label: '會議記錄', key: 'meetingRecords' },
  { label: '地址證明', key: 'addressProof' },
  { label: '法團成立表格 / 周年申報表', key: 'nnc1OrNar1' },
  { label: 'BVI or Holding', key: 'bviOrHolding' },
  { label: '其他文件', key: 'otherDocuments' },
  { label: 'Search', key: 'search' },
  { label: 'IC', key: 'ic' },
];

const result = [
  { label: '客戶活動紀錄 (信件、電話、來訪、對CDD有否回應)', key: 'clientActivityRecord' },
  { label: '客戶來源風險評級/ Level', key: 'clientSourceRiskLevel' },
  { label: '公司業務風險評級', key: 'businessRiskLevel' },
  { label: '頻繁監察', key: 'frequentMonitoring' },
  { label: '查冊日期', key: 'searchDate' },
  { label: '審核人員', key: 'reviewer' },
];
const emit = defineEmits(['update:kyc']);

const updateValue = (propName, newValue) => {
  const newKyc = { ...props.kyc };
  newKyc[propName] = newValue;
  emit('update:kyc', { ...newKyc });
};
</script>
