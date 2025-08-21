<script setup lang="ts">
const mode = useColorMode();
mode.value = 'dark';
</script>

<template>
  <div class="w-full min-h-screen overflow-hidden">
    <!-- <LayoutHeader /> -->

    <div class="w-full">
      <slot />
    </div>
  </div>
</template>
