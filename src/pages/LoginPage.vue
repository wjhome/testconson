<template>
  <b-container fluid class="d-flex align-items-center vh-100">
    <b-card class="w-100">
      <div class="d-flex justify-content-center">
        <img src="../assets/logo.png" height="32px" />
      </div>

      <b-row class="mt-4">
        <b-col cols="12" md="6">
          <b-form-group label="電郵地址">
            <b-form-input v-model="email" type="email" />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="密碼">
            <b-form-input v-model="password" type="password" />
          </b-form-group>
        </b-col>
      </b-row>
      <div>
        <b-link @click="$bvModal.show('support-modal')">忘記密碼？</b-link>
      </div>

      <b-button variant="primary" block @click="signIn">登入</b-button>

      <div class="d-flex justify-content-between align-items-center mt-2">
        <span class="text-muted">版本: {{ version }}</span>
      </div>
    </b-card>
    <SupportModal
      message="請聯絡技術支援 - Tyco Technology Limited, 重設密碼!"
      title="技術支援"
      supportEmail="info@tyco-hk.com"
    />
  </b-container>
</template>

<script setup>
import SupportModal from '@/components/modals/SupportModal.vue';
import { auth } from '@/firebase';
import { userLogin } from '@/store/';
import { getIdToken, signInWithEmailAndPassword } from 'firebase/auth';
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router/composables';

import { version } from '../../package.json';

const router = useRouter();
const route = useRoute();
const loginStore = userLogin();
const email = ref(null);
const password = ref(null);
const signIn = async () => {
  console.log('登入中...');
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email.value, password.value);
    console.log('登入成功:', userCredential);
    const user = userCredential.user;
    console.log('取得使用者資料:', user);
    const token = await getIdToken(user);
    localStorage.setItem('firebase_token', token);
    localStorage.setItem('staffId', user.uid);

    await loginStore.verifyStaff(user.uid);
    const redirect = route.query.redirect || '/home';
    router.push(redirect);
  } catch (error) {
    console.error('登入失敗:', error);
  }
};
</script>
