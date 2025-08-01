<script setup lang="ts">
// const { isConnected } = useWallet();
</script>

<template>
  <div
    class="w-full min-h-screen flex flex-col items-center"
  >
    <NodeIntroduction :type="'guardian'" />
    <NodePioneer :type="'guardian'" />
  </div>
</template>
