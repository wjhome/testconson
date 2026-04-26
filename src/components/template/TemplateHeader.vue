<template>
  <div>
    <table>
      <tr v-if="logo[type]">
        <td style="width: 30%">
          <img :src="`/${logo[type]}`" alt="" width="100%" />
        </td>
        <td style="width: 70%"></td>
      </tr>
      <tr v-else>
        <td colspan="3">
          <img :src="`/${logo.default()}`" alt="" width="100%" />
        </td>
      </tr>
    </table>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  type: String,
  content: String,
});

const logo = {
  CB: 'CB.png',
  CL: 'CB.png',
  CP: 'CB.png',
  CA: 'CB.png',
  Coffice1: 'Coffice.png',
  Coffice2: 'Coffice.png',
  Coffice3: 'Coffice.png',
  default() {
    return 'cpa.jpg';
  },
};


</script>

<style scoped>
div {
  height: 20%;
}
</style>
