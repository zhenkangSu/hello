<template>
  <router-view></router-view>
</template>

<script setup lang="ts">
import { onMounted, provide, ref } from 'vue';
import Child from './Child.vue';
import { onBeforeRouteUpdate, useRouter } from 'vue-router';
import router from './router';



</script>

<style>
</style>