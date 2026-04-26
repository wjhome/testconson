<template>
  <div>
    <b-card class="mb-4 bg-light">
      <CardHeader title="公司資料"></CardHeader>
      <b-row>
        <b-col cols="12">
          <b-form-group label="公司註冊地址">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="companyInfo.registrationAddress"
              @input="updateValue('registrationAddress', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="UBI / 商業登記證號碼">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="companyInfo.ubiNumber"
              @input="updateValue('ubiNumber', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="公司註冊編號 CI NO.">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="companyInfo.companyRegistrationNumber"
              @input="updateValue('companyRegistrationNumber', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="公司類別">
            <v-select
              :disabled="$route.params.action == 'view'"
              :options="companyTypeOptions"
              v-model="companyInfo.companyType"
              @input="updateValue('companyType', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="業務性質">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="companyInfo.natureOfBusiness"
              @input="updateValue('natureOfBusiness', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="公司狀況">
            <v-select
              :disabled="$route.params.action == 'view'"
              :options="companyStatusOptions"
              v-model="companyInfo.companyStatus"
              @input="updateValue('companyStatus', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="公司成立地">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="companyInfo.establishmentLocation"
              @input="updateValue('establishmentLocation', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="4">
          <b-form-group label="公司成立年份">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="companyInfo.establishmentYear"
              @input="updateValue('establishmentYear', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="4">
          <b-form-group label="公司成立月份">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="companyInfo.establishmentMonth"
              @input="updateValue('establishmentMonth', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="4">
          <b-form-group label="公司成立日期">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="companyInfo.establishmentDate"
              @input="updateValue('establishmentDate', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="郵寄地址A">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="companyInfo.mailingAddressA"
              @input="updateValue('mailingAddressA', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="地址註明">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="companyInfo.mailingAddressANote"
              @input="updateValue('mailingAddressANote', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="郵寄地址B">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="companyInfo.mailingAddressB"
              @input="updateValue('mailingAddressB', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="地址註明">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="companyInfo.mailingAddressBNote"
              @input="updateValue('mailingAddressBNote', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="相關檔案">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="companyInfo.relatedFiles"
              @input="updateValue('relatedFiles', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="檔案類別">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="companyInfo.fileType"
              @input="updateValue('fileType', $event)"
            />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>
  </div>
</template>

<script setup>
import { globalStore } from '@/store/';

const { companyTypeOptions, companyStatusOptions } = globalStore();

const props = defineProps({
  companyInfo: {
    type: Object,
    default: () => ({
      registrationAddress: '',
      ubiNumber: '',
      companyRegistrationNumber: '',
      companyType: '',
      natureOfBusiness: '',
      companyStatus: '',
      establishmentLocation: '',
      establishmentYear: '',
      establishmentMonth: '',
      establishmentDate: '',
      mailingAddressA: '',
      mailingAddressANote: '',
      mailingAddressB: '',
      mailingAddressBNote: '',
      relatedFiles: '',
      fileType: '',
    }),
  },
});

const emit = defineEmits(['update:companyInfo']);

const updateValue = (propName, newValue) => {
  const newCompany = { ...props.companyInfo };
  newCompany[propName] = newValue;
  emit('update:companyInfo', newCompany);
};
</script>
