<script setup lang="ts">
import { shortAddress } from '#imports';

defineProps<{
  showAddress?: boolean;
}>();

const evmWallet = useWallet();
const walletInfo = computed(() => {
  if (evmWallet.address.value) {
    return {
      icon: evmWallet.walletInfo.value?.icon,
      address: evmWallet.address.value,
    };
  }

  return { icon: '', address: '' };
});
</script>

<template>
  <UButton
    size="sm"
    class=" md:px-2.5 md:py-1.5 px-1.5 py-1.5"
    @click="evmWallet.modal.open()"
  >
    <div class="flex items-center">
      <UAvatar
        v-if="walletInfo.address"
        size="xs"
        class="md:w-7 md:h-7 w-5 h-5 md:mr-1"
        :src="walletInfo.icon"
      />
      <div
        class="mr-1 text-white text-base font-medium"
        :class="{ 'md:block hidden': !showAddress }"
      >
        {{
          walletInfo?.address
            ? shortAddress(walletInfo.address ?? "")
            : "Connect Wallet"
        }}
      </div>
      <span v-if="!walletInfo.address">
        <IconWallet
          class=" md:w-7 md:h-7 w-5 h-5 text-white"
        />
      </span>
    </div>
  </UButton>
</template>

<style lang="scss" scoped></style>
