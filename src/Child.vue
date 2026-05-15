<template>
  <div>
    <slot :data="{name:'mike'}"/>
    <slot name="footer" :data="{age:12}"/>
  </div>
</template>

<script setup lang="ts">
</script>