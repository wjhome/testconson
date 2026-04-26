<template>
  <div>
    <b-card class="mb-4 bg-light">
      <CardHeader title="CB 服務詳細"></CardHeader>
      <!-- virtualOffice -->
      <b-row>
        <!-- row1 -->
        <b-col cols="2">
          <b-form-group label="服務計劃 (Service Plan)">
            <b-tooltip
              target="service-plan-input"
              triggers="hover focus"
              placement="top"
              variant="info"
              boundary="viewport"
            >
              例如: B1
            </b-tooltip>
            <b-form-input
              id="service-plan-input"
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.servicePlan"
              @input="updateVirtualOfficeValue('servicePlan', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="服務周期 (Period)">
            <b-tooltip
              target="service-period-input"
              triggers="hover focus"
              placement="top"
              variant="info"
              boundary="viewport"
            >
              例如: 12 Months / 9 Months 18 Days
            </b-tooltip>
            <b-form-input
              id="service-period-input"
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.servicePeriod"
              @input="updateVirtualOfficeValue('servicePeriod', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="收信地點">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.receivingLocation"
              @input="updateVirtualOfficeValue('receivingLocation', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="取信地點">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.pickupLocation"
              @input="updateVirtualOfficeValue('pickupLocation', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="T-Deposit">
            <b-form-input :value="virtualOffice.TDeposit" readonly> </b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="Plan Deposit">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.planDeposit"
              @input="updateVirtualOfficeValue('planDeposit', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>

        <!-- row2 -->
        <b-col cols="2">
          <b-form-group label="下次付款日期 (Next Paid Date)">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              :disabled="$route.params.action == 'view'"
              class="mb-2"
              v-model="virtualOffice.nextPaymentDate"
              @input="updateVirtualOfficeValue('nextPaymentDate', $event)"
            ></b-form-datepicker>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="服務開始日期 (Plan Start Date)">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              :disabled="$route.params.action == 'view'"
              class="mb-2"
              v-model="virtualOffice.planStartDate"
              @input="updateVirtualOfficeValue('planStartDate', $event)"
            ></b-form-datepicker>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="水牌">
            <v-select
              :disabled="$route.params.action == 'view'"
              :options="directoryOptions"
              v-model="virtualOffice.directory"
              @input="updateVirtualOfficeValue('directory', $event)"
            ></v-select>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="水牌申請日期">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              :disabled="$route.params.action == 'view'"
              class="mb-2"
              v-model="virtualOffice.directoryApplicationDate"
              @input="updateVirtualOfficeValue('directoryApplicationDate', $event)"
            ></b-form-datepicker>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="公司印寄存">
            <v-select
              :disabled="$route.params.action == 'view'"
              :options="trueFalseOptions"
              v-model="virtualOffice.companyChopStorage"
              @input="updateVirtualOfficeValue('companyChopStorage', $event)"
            ></v-select>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="登記董事通訊地址">
            <v-select
              :disabled="$route.params.action == 'view'"
              :options="trueFalseOptions"
              v-model="virtualOffice.registeredDirectorAddress"
              @input="updateVirtualOfficeValue('registeredDirectorAddress', $event)"
            ></v-select>
          </b-form-group>
        </b-col>

        <!-- row3 -->
        <b-col cols="4">
          <b-form-group label="額外服務 (Additional Service)">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.additionalService"
              @input="updateVirtualOfficeValue('additionalService', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="帳單總計 (Amount)">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.totalAmount"
              @input="updateVirtualOfficeValue('totalAmount', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="推廣優惠 (Promotion Discount)">
            <b-tooltip
              target="promotion-discount-input"
              triggers="hover focus"
              placement="top"
              variant="info"
              boundary="viewport"
            >
              例如: 20%
            </b-tooltip>
            <b-form-input
              id="promotion-discount-input"
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.promotionDiscount"
              @input="updateVirtualOfficeValue('promotionDiscount', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="特別折扣 (Special Discount)">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.specialDiscount"
              @input="updateVirtualOfficeValue('specialDiscount', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="帳單提示方式 (Invoice Method)">
            <b-tooltip
              target="invoice-method-input"
              triggers="hover focus"
              placement="top"
              variant="info"
              boundary="viewport"
            >
              例如: Email Admin
            </b-tooltip>
            <b-form-input
              id="invoice-method-input"
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.invoiceMethod"
              @input="updateVirtualOfficeValue('invoiceMethod', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>

        <!-- row4 -->
        <b-col cols="12">
          <b-form-group label="服務歷史紀錄 (Plan History)">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.planHistory"
              @input="updateVirtualOfficeValue('planHistory', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>

        <!-- row5 -->
        <b-col cols="2">
          <b-form-group label="名冊存放">
            <v-select
              :disabled="$route.params.action == 'view'"
              :options="trueFalseOptions"
              v-model="virtualOffice.nameListStorage"
              @input="updateVirtualOfficeValue('nameListStorage', $event)"
            ></v-select>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="存放服務申請日期">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              :disabled="$route.params.action == 'view'"
              class="mb-2"
              v-model="virtualOffice.storageServiceApplicationDate"
              @input="updateVirtualOfficeValue('storageServiceApplicationDate', $event)"
            ></b-form-datepicker>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="五冊齊備">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.fiveBooksReady"
              @input="updateVirtualOfficeValue('fiveBooksReady', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="名冊收取人員">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.nameListReceiver"
              @input="updateVirtualOfficeValue('nameListReceiver', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>

        <!-- row6 -->
        <b-col cols="2">
          <b-form-group label="信件通知">
            <b-tooltip
              target="mail-notification-input"
              triggers="hover focus"
              placement="top"
              variant="info"
              boundary="viewport"
            >
              例如: Email Admin
            </b-tooltip>
            <b-form-input
              id="mail-notification-input"
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.mailNotification"
              @input="updateVirtualOfficeValue('mailNotification', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="電郵地址 / 電話號碼">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.emailOrPhone"
              @input="updateVirtualOfficeValue('emailOrPhone', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="會計收信">
            <v-select
              :disabled="$route.params.action == 'view'"
              :options="trueFalseOptions"
              v-model="virtualOffice.mailboxForAccounting"
              @input="updateVirtualOfficeValue('mailboxForAccounting', $event)"
            ></v-select>
          </b-form-group>
        </b-col>
        <b-col cols="2">
          <b-form-group label="信件轉寄處理">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.mailForwarding"
              @input="updateVirtualOfficeValue('mailForwarding', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="4">
          <b-form-group label="信件轉寄地址">
            <v-select
              :disabled="$route.params.action == 'view'"
              :options="mailForwardingAddressOptions"
              v-model="virtualOffice.mailForwardingAddress"
              @input="updateVirtualOfficeValue('mailForwardingAddress', $event)"
            ></v-select>
          </b-form-group>
        </b-col>

        <!-- row7 -->
        <b-col cols="12">
          <b-form-group label="收件備註及過往紀錄 (Mail Remark & History)">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualOffice.mailRemarkHistory"
              @input="updateVirtualOfficeValue('mailRemarkHistory', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>
    <!-- servicedOffice -->
    <b-card class="mb-4 bg-light">
      <CardHeader title="服務式辦公室"></CardHeader>
      <b-row>
        <b-col cols="6">
          <b-form-group label="房間或辦公桌號碼 (Room / Desk No.)">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="servicedOffice.roomNumber"
              @input="updateServicedOfficeValue('roomNumber', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="服務按金 (Plan Deposit)">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="servicedOffice.planDeposit"
              @input="updateServicedOfficeValue('planDeposit', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="合約開始日期 (Agreement start date)">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              :disabled="$route.params.action == 'view'"
              class="mb-2"
              v-model="servicedOffice.agreementStartDate"
              @input="updateServicedOfficeValue('agreementStartDate', $event)"
            ></b-form-datepicker>
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="合約完結日期 (Agreement end date)">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              placeholder=""
              :disabled="$route.params.action == 'view'"
              class="mb-2"
              v-model="servicedOffice.agreementEndDate"
              @input="updateServicedOfficeValue('agreementEndDate', $event)"
            ></b-form-datepicker>
          </b-form-group>
        </b-col>
        <b-col cols="4">
          <b-form-group label="影印機密碼 (Printing password)">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="servicedOffice.printingPassword"
              @input="updateServicedOfficeValue('printingPassword', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="4">
          <b-form-group label="長途電話密碼 ( IDD password)">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="servicedOffice.iddPassword"
              @input="updateServicedOfficeValue('iddPassword', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="4">
          <b-form-group label="房間密碼 (Room Password)">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="servicedOffice.roomPassword"
              @input="updateServicedOfficeValue('roomPassword', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="額外地址組合服務 SOB (same as related)">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="servicedOffice.additionalAddressServiceSob"
              @input="updateServicedOfficeValue('additionalAddressServiceSob', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="特別優惠 (Special offer)">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="servicedOffice.specialOffer"
              @input="updateServicedOfficeValue('specialOffer', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="備註 (Remark)">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="servicedOffice.remark"
              @input="updateServicedOfficeValue('remark', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="服務歷史紀錄 (Plan History)">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="servicedOffice.planHistory"
              @input="updateServicedOfficeValue('planHistory', $event)"
            ></b-form-input>
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>
  </div>
</template>

<script setup>
import { globalStore } from '@/store/';

const { directoryOptions, trueFalseOptions, mailForwardingAddressOptions } = globalStore();

const props = defineProps({
  virtualOffice: {
    type: Object,
    default: () => ({
      servicePlan: '',
      receivingLocation: '',
      servicePeriod: '',
      pickupLocation: '',
      mailNotification: '',
      emailOrPhone: '',
      nextPaymentDate: '',
      planStartDate: '',
      additionalService: '',
      directory: '',
      directoryApplicationDate: '',
      companyChopStorage: '',
      registeredDirectorAddress: '',
      mailboxForAccounting: '',
      TDeposit: '',
      planDeposit: '',
      totalAmount: '',
      promotionDiscount: '',
      invoiceMethod: '',
      specialDiscount: '',
      mailRemarkHistory: '',
      planHistory: '',
      nameListStorage: '',
      storageServiceApplicationDate: '',
      nameListReceiver: '',
      mailForwarding: '',
      mailForwardingAddress: '',
      fiveBooksReady: '',
    }),
  },
  servicedOffice: {
    type: Object,
    default: () => ({
      roomNumber: '',
      planDeposit: '',
      agreementStartDate: '',
      agreementEndDate: '',
      printingPassword: '',
      iddPassword: '',
      roomPassword: '',
      additionalAddressServiceSob: '',
      specialOffer: '',
      remark: '',
      planHistory: '',
    }),
  },
});

const emit = defineEmits(['update:virtualOffice', 'update:servicedOffice']);

const updateVirtualOfficeValue = (propName, newValue) => {
  const newVirtualOfficeValue = { ...props.virtualOffice };
  newVirtualOfficeValue[propName] = newValue;
  emit('update:virtualOffice', newVirtualOfficeValue);
};

const updateServicedOfficeValue = (propName, newValue) => {
  const newServicedOfficeValue = { ...props.servicedOffice };
  newServicedOfficeValue[propName] = newValue;
  emit('update:servicedOffice', newServicedOfficeValue);
};
</script>
