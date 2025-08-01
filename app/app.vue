<script lang="ts" setup>
import { Toaster } from 'vue-sonner';

useHead({
  title: 'DeepSafe',
  meta: [
    { name: 'description', content: 'The world\'s 1st CRVA (Crypto Random Verification Agent) solution, leveraging MPC, ZKP, TEE & RingVRF, creates a secure verification network for blockchain & AI.' },
  ],
});

useSeoMeta({
  title: 'DeepSafe',
  ogTitle: 'DeepSafe',
  description: 'The world\'s 1st CRVA (Crypto Random Verification Agent) solution, leveraging MPC, ZKP, TEE & RingVRF, creates a secure verification network for blockchain & AI.',
  ogDescription: 'The world\'s 1st CRVA (Crypto Random Verification Agent) solution, leveraging MPC, ZKP, TEE & RingVRF, creates a secure verification network for blockchain & AI.',
  ogImage: 'https://deepsafe.network/banner.png',
  twitterCard: 'summary_large_image',
});
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <Toaster
      :position="'bottom-right'"
      rich-colors
    />
    <UModals />
  </div>
</template>
