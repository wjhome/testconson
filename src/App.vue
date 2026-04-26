<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup>
import { auth } from '@/firebase';
import { stopTokenRefresh } from '@/utils/authGuard';
import { onMounted, onUnmounted } from 'vue';

onMounted(() => {
  auth.onAuthStateChanged(user => {
    if (!user) {
      stopTokenRefresh();
    }
  });
});

onUnmounted(() => {
  stopTokenRefresh();
});
</script>
