import { useStorage } from '@vueuse/core';
import { SignMsgModal } from '#components';
import type { UserCodeCheck, UserUser } from '~/types/swagger';
import { MintApi } from '~/utils/api/evm/mint-api';
import { ERC721Api } from '~/utils/api/evm/erc721-api';
import { BUY_NODE_WHITELIST } from '~/utils/constants';

export function useUser() {
  const route = useRoute();
  const modal = useModal();

  const { $yapi } = useNuxtApp();
  const { address, network } = useWallet();

  const mintApi = new MintApi(network.rpcUrl);

  const checking = ref(true);
  const inviterError = ref('');
  const signedUserInfo = ref<UserUser>();

  const localTokens = useStorage<{ [key: string]: string }>('tokens', {});

  const localToken = computed(() => {
    return address.value ? localTokens.value[address.value] : '';
  });

  const isInWhitelist = computed(() => {
    return BUY_NODE_WHITELIST.some(addr => addr.toLowerCase() === address.value?.toLowerCase());
  });

  // check inviter
  async function checkAddressIsAvailable(address: string) {
    try {
      inviterError.value = '';
      const nftAddr = await mintApi.guardianNftAddress();

      const nftApi = new ERC721Api(network.rpcUrl, nftAddr);
      const nfts = await nftApi.tokensOfOwner(address);

      return nfts.length > 0;
    } catch {
      return false;
    }
  }

  async function checkUserLoginedIsAvailable() {
    try {
      const user = await $yapi.userUser({}, localToken.value);
      signedUserInfo.value = user;

      if (user) {
        const isUserAvailable = await checkAddressIsAvailable(address.value!);

        if ((isUserAvailable && user) || BUY_NODE_WHITELIST.some(s => s.toLowerCase() === address.value?.toLowerCase())) {
          return true;
        } else {
          const isInviterAvailable = await checkAddressIsAvailable(user.userInvitationAddress);
          if (!isInviterAvailable) {
            localTokens.value[address.value!] = '';
            // account existed, invite code is not available
            inviterError.value = 'The invitation code is inactive.';
            // reject(new Error('The invitation code is inactive.'));
            return false;
          } else {
            return true;
          }
        }
      }
    } catch (err) {
      if (err instanceof Error) {
        if (err.message === 'Unauthenticated') {
          return false;
        }
      }
    }
  }

  async function validateUser() {
    if (!address.value) return false;
    inviteCodeError.value = '';

    const isRegister = await $yapi.userCheck({ address: address.value });
    if (isRegister) {
      // Logined
      if (localToken.value) {
        const isAvailable = await checkUserLoginedIsAvailable();
        if (!isAvailable) {
          modal.open(SignMsgModal);
        }
      } else {
        modal.open(SignMsgModal);
      }
    } else {
      modal.open(SignMsgModal);
    }
  }

  // Invite

  const routeInviteCode = computed<string | undefined>(() => {
    return route.query?.inviteCode as string | undefined;
  });
  const inviteCodeChecking = ref(false);
  const inviteCodeError = ref('');
  const inviteInfo = ref<UserCodeCheck>();
  const inviteCode = ref(routeInviteCode.value);

  async function checkInviteCode(code: string) {
    inviteCodeError.value = '';
    inviteCodeChecking.value = true;

    try {
      const addr = await $yapi.userCodeCheck({ code: code });

      const isAvailable = await checkAddressIsAvailable(addr);
      if (!isAvailable) {
        inviterError.value = 'You need an invitation code to access.';
        // throw new Error('You need an invitation code to access.');
      }
      inviteInfo.value = addr;
    } catch (err) {
      if (err instanceof Error) {
        inviteCodeError.value = err.message;
      }
    } finally {
      inviteCodeChecking.value = false;
    }
  }

  watchDebounced(
    inviteCode,
    () => {
      const code = routeInviteCode.value ?? inviteCode.value;
      if (code) {
        checkInviteCode(code);
      } else {
        inviteCodeError.value = '';
      }
    },
    { debounce: 1000, immediate: true },
  );

  watch(
    address,
    () => {
      if (address.value) {
        validateUser();
      }
    },
    {
      immediate: true,
      deep: true,
    },
  );

  return {
    localToken,
    localTokens,
    checking,
    inviteCodeChecking,
    inviteCodeError,
    inviteInfo,
    inviteCode,
    routeInviteCode,
    inviterError,
    signedUserInfo,
    isInWhitelist,
    checkInviteCode,
    validateUser,
    checkAddressIsAvailable,
  };
}
