<script setup lang="ts">
// const { isConnected } = useWallet();

definePageMeta({
  middleware: (context) => {
    console.log(context);
    const queryStr = context.query['access'];
    if (!queryStr) {
      return navigateTo('/');
    }
  },
});
</script>

<template>
  <div class="w-full min-h-screen flex flex-col items-center">
    <NodeIntroduction :type="'verifier'" />
    <NodePioneer :type="'verifier'" />
  </div>
</template>
