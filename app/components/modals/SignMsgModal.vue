<script setup lang="ts">
import { toast } from 'vue-sonner';
import { BUY_NODE_WHITELIST } from '~/utils/constants';
import { shortAddress } from '~/utils/helpers';

const isLoading = ref(false);
const { $yapi } = useNuxtApp();

const {
  checkAddressIsAvailable,
  inviterError,
  inviteCode,
  routeInviteCode,
  localTokens,
  isInWhitelist,
  inviteCodeChecking,
  inviteCodeError,
  inviteInfo,
  signedUserInfo,
} = useUser();
const { signMessage, address, open, disconnect } = useWallet();
const route = useRoute();
const modal = useModal();

const referral = route.query.inviteCode as string | undefined;

const input = computed({
  set(val: string) {
    inviteCode.value = val;
  },
  get() {
    return inviteCode.value;
  },
});

const { data } = useAsyncData(
  async () => {
    if (!address.value) return Promise.resolve(null);
    return $yapi.userCheck({ address: address.value });
  },
  {
    watch: [address],
  },
);

async function signIn() {
  if (!address.value) {
    cancel();
    return;
  }

  try {
    if (!data.value) {
      if (!isInWhitelist.value && !input.value) {
        throw new Error('Please input the referral code');
      }
    }

    isLoading.value = true;
    const _tokens = { ...localTokens.value };
    const message = await $yapi.userMsgToLogin({});
    const signature = await signMessage(message);

    const response = await $yapi.userUserLoginPost({
      address: address.value!,
      message,
      signature: signature!,
      invitationCode: data.value ? undefined : input.value,
    });

    const user = await $yapi.userUser({}, response);

    signedUserInfo.value = user;
    const isUserAvailable = await checkAddressIsAvailable(address.value);

    if (
      (isUserAvailable && data.value)
      || BUY_NODE_WHITELIST.some(
        s => s.toLowerCase() === address.value?.toLowerCase(),
      )
    ) {
      _tokens[address.value!] = response;
      localTokens.value = _tokens;
      modal.close();
    } else {
      const isInviterAvailable = await checkAddressIsAvailable(
        user.userInvitationAddress,
      );
      if (isInviterAvailable) {
        _tokens[address.value!] = response;
        localTokens.value = _tokens;
        modal.close();
      } else {
        if (data.value) {
          inviterError.value = 'The invitation code is inactive.';
        } else {
          inviterError.value = 'You need an invitation code to access.';
        }
      }
    }
  } catch (error: any) {
    if ('message' in error && error.message) {
      handleJsonRpcError(error, toast);
    }
  } finally {
    isLoading.value = false;
  }
}

function cancel() {
  disconnect();
  open();
  modal.close();
}
</script>

<template>
  <UModal prevent-close>
    <div class="py-[48px] px-[66px] flex flex-col justify-center">
      <div class="flex flex-row item-center">
        <span class="text-[24px] font-bold text-primary">Sign In</span>
        <div
          class="h-fit rounded-full py-1 px-4 bg-gray-600 text-white text-center text-[14px] ml-4"
        >
          {{ shortAddress(address ?? '') }}
        </div>
      </div>

      <div class="mt-2 text-[18px]">
        <p>
          {{ 'Please verify your wallet ownership to access.' }}
        </p>
        <p
          v-if="inviterError"
          class="text-sm font-medium pt-3 text-gray-300/70"
        >
          <span>{{
            `Your wallet has been registered and associated with the invitation code: `
          }}</span>
          <span>{{ signedUserInfo?.userInviterCode ?? '--' }}</span>
        </p>
        <p
          v-if="inviterError"
          class="text-red-500 text-sm font-medium pt-3"
        >
          {{ inviterError }}
        </p>
      </div>
      <div
        v-if="!referral && data !== true"
        class="flex flex-col mt-4"
      >
        <label
          for="referral"
          class="w-full flex flex-row justify-between"
        >
          <span class="font-semibold">{{ 'Referral Code' }}</span>
        </label>
        <UInput
          v-model="inviteCode"
          class="rounded-[8px] mt-[10px] text-white"
          size="md"
          placeholder="Please input the referral code"
          :disabled="!!routeInviteCode"
          :ui="{
            color: {
              white: {
                outline:
                  'shadow-sm ring-2 ring-inset ring-primary-800 dark:ring-primary-800 focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400',
              },
            },
          }"
        >
          <template #trailing>
            <span>
              <span v-if="inviteCodeChecking">
                <UIcon name="eos-icons:loading" />
              </span>
              <span v-else-if="inviteCodeError">
                <UIcon
                  name="clarity:warning-solid"
                  class="text-2xl text-red-400"
                /> </span></span>
          </template>
        </UInput>
        <p
          v-if="inviteCodeError"
          class="text-sm text-red-400 font-normal pt-0.5"
        >
          <span>{{ inviteCodeError }}</span>
        </p>
      </div>
      <div class="w-full text-center pt-[20px]">
        <div class="grid grid-cols-2 gap-[20px] mt-[16px]">
          <UButton
            block
            variant="outline"
            class="rounded-full"
            color="white"
            @click="cancel"
          >
            {{ 'Change Wallet' }}
          </UButton>
          <UButton
            block
            class="rounded-full"
            :loading="isLoading"
            :disabled="!isInWhitelist && (!data && !inviteInfo) || !!inviterError"
            @click="signIn"
          >
            {{ 'Sign In' }}
          </UButton>
        </div>
      </div>
    </div>
  </UModal>
</template>
