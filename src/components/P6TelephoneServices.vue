<template>
  <div>
    <b-card class="mb-4 bg-light">
      <CardHeader title="電話服務 Virtual Call Service">
        <div class="d-flex w-50">
          <b-form-group label="接聽電話 Call No." class="w-100 mr-2">
            <b-form-input
              class="w-100"
              :disabled="$route.params.action == 'view'"
              v-model="virtualCall.callNumber"
              @input="updateValue('callNumber', $event)"
            />
          </b-form-group>
          <b-form-group label="已停用" class="w-25 text-right">
            <b-form-checkbox
              :disabled="$route.params.action == 'view'"
              v-model="virtualCall.isStopped"
              @input="updateValue('isStop', $event)"
              @change="showAlert()"
            >
            </b-form-checkbox>
          </b-form-group>
        </div>
      </CardHeader>
      <b-row>
        <b-col cols="6">
          <b-form-group label="虛擬電話號碼 Virtual No.">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualCall.virtualPhoneNumber"
              @input="updateValue('virtualPhoneNumber', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="傳真號碼 Fax No.">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualCall.faxNumber"
              @input="updateValue('faxNumber', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="Call Name">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualCall.callName"
              @input="updateValue('callName', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="接聽方式">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualCall.answeringMethod"
              @input="updateValue('answeringMethod', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="轉駁">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualCall.callForwarding"
              @input="updateValue('callForwarding', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="6">
          <b-form-group label="留言">
            <b-form-input
              :disabled="$route.params.action == 'view'"
              v-model="virtualCall.voicemail"
              @input="updateValue('voicemail', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="Call Remark">
            <b-form-textarea
              :disabled="$route.params.action == 'view'"
              v-model="virtualCall.callRemark"
              @input="updateValue('callRemark', $event)"
            />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-form-group label="Call History">
            <b-form-textarea
              :disabled="$route.params.action == 'view'"
              v-model="virtualCall.callHistory"
              @input="updateValue('callHistory', $event)"
            />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <AlertModal message="請刪除接聽號碼 Call No." title="提示訊息" />
  </div>
</template>

<script setup>
import AlertModal from '@/components/modals/AlertModal.vue';
import { useBvModal } from '@/composables/bvModal';

const bvModal = useBvModal();
const props = defineProps({
  virtualCall: {
    type: Object,
    default: () => ({
      isStopped: false,
      virtualPhoneNumber: '',
      faxNumber: '',
      callName: '',
      answeringMethod: '',
      callForwarding: '',
      voicemail: '',
      callRemark: '',
      callHistory: '',
    }),
  },
});

const emit = defineEmits(['update:virtualCall']);

const updateValue = (propName, newValue) => {
  const newVirtualCall = { ...props.virtualCall };
  newVirtualCall[propName] = newValue;
  emit('update:virtualCall', newVirtualCall);
};

const showAlert = () => {
  if (!props.virtualCall.isStopped) return;
  bvModal.show('alert-modal');
};
</script>
