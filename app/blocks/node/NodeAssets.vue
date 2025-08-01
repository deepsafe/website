<script setup lang="ts">
// Start of Selection
import { ethers } from 'ethers';
import { toast } from 'vue-sonner';

const props = withDefaults(
  defineProps<{
    type?: 'guardian' | 'verifier';
  }>(),
  {
    type: 'guardian',
  },
);

const { network } = useWallet();
const { localToken, checkAddressIsAvailable, isInWhitelist } = useUser();
const { $yapi } = useNuxtApp();
const { guardianNfts, bonusNfts, verifierNfts, guardianFetching, buyNode, buyMedalNFT, api }
  = useNode();

const { data: mintNftPrice } = useNuxtData('nfts-price');
const { data: payToken } = useNuxtData('pay-token');
const { data: nodeNum } = useNuxtData<{
  totalSupply: number;
  supplyCeiling: number;
  totalSupply2: number;
  supplyCeiling2: number;
} | null>('node-sale-count');

const buyingAmountOfNFT2 = ref(1);
const defaultTabIndex = computed(() => {
  if (props.type === 'verifier') {
    return 1;
  }
  return 0;
});

const inputAmount = computed({
  set(val) {
    if (Number(val)) {
      buyingAmountOfNFT2.value = Number(val);
    }
  },
  get() {
    return buyingAmountOfNFT2.value;
  },
});

const { data: userData, status } = useAsyncData(
  'user-info',
  () =>
    localToken.value
      ? $yapi.userUser({}, localToken.value)
      : Promise.resolve(null),
  { server: false, watch: [localToken], immediate: true, deep: true },
);

const { data: isInviter } = useAsyncData(
  'inviter-available',
  () =>
    userData.value
      ? checkAddressIsAvailable(userData.value.userInvitationAddress)
      : Promise.resolve(null),
  {
    server: false,
    lazy: true,
    immediate: true,
    deep: true,
    watch: [userData],
  },
);

const isInviteCodeAvailable = computed(() => {
  if (props.type === 'guardian') {
    return (guardianNfts.value?.length ?? 0) > 0;
  } else if (props.type === 'verifier') {
    return (guardianNfts.value?.length ?? 0) > 0 || (verifierNfts.value?.length ?? 0) > 0;
  }
  return false;
});

const tabItems = computed(() => {
  const totalSupply = nodeNum.value?.totalSupply ?? 0;
  const supplyCeiling = nodeNum.value?.supplyCeiling ?? 0;
  const totalSupply2 = nodeNum.value?.totalSupply2 ?? 0;
  const supplyCeiling2 = nodeNum.value?.supplyCeiling2 ?? 0;
  return [
    {
      key: 'guardian',
      label: 'Guardian',
      totalSupply: totalSupply,
      supplyCeiling: supplyCeiling,
      end: totalSupply >= supplyCeiling,
    },
    {
      key: 'medal',
      label: 'Medal',
      totalSupply: totalSupply2,
      supplyCeiling: supplyCeiling2,
      end: totalSupply2 >= supplyCeiling2,
    },
  ];
});

const guardianAssets = computed(() => {
  const guardian = guardianNfts.value ?? [];
  const bounds = bonusNfts.value ?? [];
  const verifier = verifierNfts.value ?? [];

  const list = [];

  if (props.type === 'guardian') {
    if (guardian.length > 0) {
      list.push({ label: 'Guardian NFTs', list: guardian });
    }

    if (bounds.length > 0) {
      list.push({ label: 'Bonus NFTs', list: bounds });
    }
  } else if (props.type === 'verifier') {
    if (verifier.length > 0) {
      list.push({ label: 'Verifier NFTs', list: verifier });
    }
  }
  return list;
});

const tabOptions = computed(() => {
  const list = [{ id: 'network', label: 'Network', value: network.label }];
  return {
    guardian: [
      ...list,
      {
        id: 'price',
        label: 'Guardian Price',
        value: `$ ${formatAmount(mintNftPrice.value?.nft1 ?? '15000')}`,
      },
      {
        id: 'token',
        label: 'Equity Token',
        value: `${formatAmount('100000')} DEF`,
      },
      { id: 'quantity', label: 'Quantity', value: '1' },
      {
        id: 'check',
        label: 'Check',
        value: `${formatAmount(mintNftPrice.value?.nft1 ?? '15000')} ${
          payToken.value?.symbol ?? ''
        }`,
      },
    ],
    medal: [
      ...list,
      {
        id: 'price',
        label: 'Medal Price',
        value: `$ ${formatAmount(mintNftPrice.value?.nft2 ?? '800 ')}`,
      },
      {
        id: 'token',
        label: 'Equity Token',
        value: `${formatAmount('5000')} DEF`,
      },
      { id: 'quantity', label: 'Quantity', value: '1' },
      {
        id: 'check',
        label: 'Check',
        value: `${formatAmount(
          (
            Number(mintNftPrice.value?.nft2 ?? '800') * buyingAmountOfNFT2.value
          ).toString(),
        )} ${payToken.value?.symbol ?? ''}`,
      },
    ],
  };
});

const onCopy = () => {
  const { copy } = useClipboard({
    source: new URL(
      `/${props.type}?inviteCode=${userData.value!.userInvitationCode}${props.type === 'verifier' ? `&access=vip${guardianNfts.value?.[0]?.id || verifierNfts.value?.[0]?.id || '1'}` : ''}`,
      window.location.origin,
    ).href,
    legacy: true,
  });
  copy();
  toast.success('Copied');
};

const loading = ref(false);
async function onSubmit(id: 'guardian' | 'medal') {
  try {
    loading.value = true;
    if (!payToken.value) {
      await refreshNuxtData('pay-token');
      if (!payToken.value) {
        throw new Error('Please waiting try again...');
      }
    }
    const userInvitationAddress = userData.value?.userInvitationAddress;
    if (!isInWhitelist.value && !userInvitationAddress) {
      throw new Error('Inviter inactive');
    }

    if (id === 'guardian') {
      const res = await buyNode({
        amount: ethers.parseUnits(
          mintNftPrice.value?.nft1,
          payToken.value?.decimals,
        ),
        payToken: payToken.value!.address,
        refer:
          isInWhitelist.value && !isInviter.value
            ? ethers.ZeroAddress
            : userInvitationAddress || ethers.ZeroAddress,
      });
      toast.promise(api.checkTransaction(res.hash), {
        loading: 'Sending transaction...',
        success: () => {
          refreshNuxtData();
          return 'Transaction Successful';
        },
        error: () => 'Transaction Fail',
        description: `Buying 1 ${
          props.type === 'guardian' ? 'Guardian' : 'Verifier'
        } NFT`,
        action: {
          label: 'View tx',
          onClick: () => {
            window.open(`${network.scanUrl}/tx/${res.hash}`, '_blank');
          },
        },
      });
    } else if (id === 'medal') {
      const res = await buyMedalNFT({
        amount: ethers.parseUnits(
          (
            Number(mintNftPrice.value?.nft2 || 0)
            * (buyingAmountOfNFT2.value ?? 0)
          ).toString(),
          payToken.value?.decimals,
        ),
        num: buyingAmountOfNFT2.value,
        payToken: payToken.value!.address,
        refer:
          isInWhitelist.value && !isInviter.value
            ? ethers.ZeroAddress
            : userData.value?.userInvitationAddress || ethers.ZeroAddress,
      });
      inputAmount.value = '1';
      toast.promise(api.checkTransaction(res.hash), {
        loading: 'Sending transaction...',
        success: () => {
          refreshNuxtData();
          return 'Transaction Successful';
        },
        error: () => 'Transaction Fail',
        description: `Buying ${buyingAmountOfNFT2.value} ${
          props.type === 'guardian' ? 'Guardian' : 'Verifier'
        } NFTs`,
        action: {
          label: 'View tx',
          onClick: () => {
            window.open(`${network.scanUrl}/tx/${res.hash}`, '_blank');
          },
        },
      });
    }

    refreshNuxtData();
  } catch (err: any) {
    loading.value = false;
    console.log(err);

    handleJsonRpcError(err, toast);
  } finally {
    loading.value = false;
  }
}

function onAmountChange(type: 'plus' | 'minus') {
  if (type === 'minus') {
    if (buyingAmountOfNFT2.value > 1) {
      buyingAmountOfNFT2.value -= 1;
    }
  } else if (type === 'plus') {
    if (
      buyingAmountOfNFT2.value
      < Number(nodeNum.value?.supplyCeiling2 || '0')
      - Number(nodeNum.value?.totalSupply2 || '0')
    ) {
      buyingAmountOfNFT2.value += 1;
    }
  }
}

const jumping = ref('');
async function toExplorer(contract: string, tokenId: string) {
  try {
    jumping.value = contract + tokenId;
    // https://testnet.bscscan.com/nft/0x91ca58f1d6271bf9252c9ffd94feea8b1ef7fb07/2
    window.open(`${'https://www.oklink.com/bsc/assets'}/${contract}/${tokenId}`, '_blank');
  } catch (err) {
    if (err instanceof Error) {
      toast.error(err.message);
    }
  } finally {
    jumping.value = '';
  }
}

onMounted(() => {
  refreshNuxtData('pay-token');
});
</script>

<template>
  <div
    v-if="status === 'success' || userData"
    class="w-full md:pt-[100px] pt-[50px] z-40 pb-20"
  >
    <div
      class="w-full rounded-[30px] md:px-[38px] px-[18px] md:py-7 py-3.5 bg-primary-200/80 text-primary-950"
    >
      <div class="w-full flex md:flex-row flex-col lg:gap-10 md:gap-6 gap-3">
        <div class="md:w-1/2 w-full">
          <div class="flex items-center gap-1.5 pb-1.5">
            <p class="font-light text-base">
              My Invitation Code:
            </p>
            <template v-if="guardianFetching && !isInviteCodeAvailable">
              <USkeleton
                class=" w-[110px] h-10 rounded-2xl bg-[#F4D5C4]"
                :ui="{ background: 'bg-[#F4D5C4] dark:bg-[#F4D5C4]' }"
              />
            </template>
            <div
              v-else
              class="md:px-3 md:py-2.5 px-2 py-1.5 bg-[#F4D5C4] rounded-2xl text-[#D76C11] flex items-center justify-center"
            >
              <template v-if="!isInviteCodeAvailable">
                <UIcon
                  name="clarity:warning-solid"
                  class="text-2xl"
                />
                <span class="uppercase text-base font-bold">Inactive</span>
              </template>

              <div
                v-else
                class="p-[4px]cursor-pointer flex items-center gap-1"
              >
                <span>{{ userData?.userInvitationCode }}</span>
                <span
                  class="inline-flex cursor-pointer"
                  @click="onCopy"
                >
                  <UIcon
                    name="solar:copy-line-duotone"
                    class="text-xl"
                  />
                </span>
              </div>
            </div>

            <div v-if="!isInviteCodeAvailable">
              <UTooltip
                :ui="{
                  base: '[@media(pointer:coarse)]:hidden h-fit px-2 py-1 text-xs font-normal truncate relative',
                }"
              >
                <UIcon
                  name="carbon:warning"
                  class="text-2xl cursor-pointer"
                />

                <template #text>
                  <span class="whitespace-pre-wrap text-wrap">You need to purchase as least 1 Guardian NFT to active your
                    invitation code.</span>
                </template>
              </UTooltip>
            </div>
          </div>

          <div class="pt-4">
            <p class="text-[40px] leading-none font-bold pb-4">
              My Assets
            </p>

            <div
              v-if="guardianAssets.length === 0"
              class="w-full pt-16 flex items-center justify-center"
            >
              <IconEmptyData class="w-[100px] h-[100px] opacity-70" />
            </div>

            <div>
              <div
                v-for="(item, index) in guardianAssets"
                :key="index"
                class="md:pb-7 pb-3.5"
              >
                <p class="text-xl font-bold pb-1.5">
                  {{ item.label }}
                </p>

                <div class="grid grid-cols-3 gap-3">
                  <div
                    v-for="n in item.list"
                    :key="n.id"
                    class="w-full relative flex flex-col aspect-[0.87/1] rounded-xl overflow-hidden bg-[#D6D2E4] cursor-pointer"
                    @click="toExplorer(n.address, n.id)"
                  >
                    <div
                      v-if="n.address + n.id === jumping"
                      class="absolute top-0 left-0 w-full h-full z-10 backdrop-blur-sm"
                    >
                      <div
                        class="w-full h-full flex justify-center items-center"
                      >
                        <UIcon
                          name="i-tdesign-loading"
                          class="animate-spin"
                        />
                      </div>
                    </div>
                    <div
                      v-if="index === 0"
                      class="w-full aspect-[1/1] overflow-hidden"
                    >
                      <ClientOnly>
                        <video
                          width="100%"
                          height="100%"
                          class="max-h-full min-h-full object-cover"
                          autoplay
                          loop
                          muted
                          playsinline
                        >
                          <source
                            :src="n.img.url"
                            type="video/mp4"
                          >
                        </video>
                      </ClientOnly>
                    </div>
                    <div
                      v-else-if="index === 1"
                      class="w-full aspect-[1/1] overflow-hidden"
                    >
                      <ClientOnly>
                        <NuxtImg
                          :src="n.img.url"
                          class="w-full h-full object-cover"
                        />
                      </ClientOnly>
                    </div>
                    <div class="grow p-2 flex justify-between">
                      <p class="text-sm font-normal">
                        {{ `${n.img.name}` }}
                      </p>
                      <p class="text-sm font-normal">
                        {{ ` #${n.id}` }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="md:w-1/2 w-full">
          <UTabs
            :items="tabItems"
            class="w-full"
            :model-value="defaultTabIndex"
            :default-index="defaultTabIndex"
            :ui="{ list: { base: 'hidden' } }"
          >
            <template #item="{ item }">
              <div class="w-full">
                <div class="md:pb-8 pb-4 md:pt-4 pt-2">
                  <p class="text-xl font-bold">
                    Global Progress
                  </p>
                  <div class="pb-1 md:pt-2 pt-1">
                    <div
                      class="rounded-xl overflow-hidden border border-[#D9D0EF]"
                    >
                      <UProgress
                        :value="Number(item.totalSupply)"
                        :max="Number(item.supplyCeiling)"
                        :ui="{
                          progress: {
                            base: 'h-5',
                            rounded: ' rounded-full',
                            track:
                              '[&::-webkit-progress-bar]:bg-white [&::-webkit-progress-bar]:dark:bg-white [@supports(selector(&::-moz-progress-bar))]:bg-white [@supports(selector(&::-moz-progress-bar))]:dark:bg-white',
                            background:
                              '[&::-webkit-progress-value]:bg-gradient-to-r [&::-webkit-progress-value]:from-[#371E8C] [&::-webkit-progress-value]:to-[##B69DEC]/0 [&::-moz-progress-value]:bg-gradient-to-r [&::-moz-progress-value]:from-[#371E8C] [&::-moz-progress-value]:to-[##B69DEC]/0',
                          },
                        }"
                      />
                    </div>
                  </div>

                  <p class="text-center font-base font-normal">
                    {{ `${item.totalSupply} / ${item.supplyCeiling}` }}
                  </p>
                </div>

                <div class="space-y-5 md:pb-11 pb-5">
                  <div
                    v-for="op in (tabOptions[(item.key as 'guardian' | 'medal')] ?? [])"
                    :key="op.id"
                    class="flex justify-between items-center gap-4"
                  >
                    <div class="text-xl font-normal bg-transparent">
                      {{ op.label }}:
                    </div>
                    <div
                      v-if="op.id === 'quantity' && item.key === 'medal'"
                      class="w-3/5 flex items-center"
                    >
                      <div class="w-full">
                        <div class="w-full flex items-center">
                          <div
                            class="w-full flex justify-end text-sm font-semibold text-end pb-1 gap-1"
                          >
                            <UButton
                              icon="ic:outline-minus"
                              @click="onAmountChange('minus')"
                            />

                            <CustomInput
                              v-model="inputAmount"
                              :min="1"
                              :max="
                                Number(item.supplyCeiling)
                                  - Number(item.totalSupply)
                              "
                              class="w-[80px]"
                              style="
                                height: 30px;
                                text-align: center;
                                padding: 6px;
                              "
                              :type="'number'"
                              :precision="0"
                              placeholder="Amount"
                            />
                            <UButton
                              icon="ic:outline-plus"
                              @click="onAmountChange('plus')"
                            />
                          </div>

                          <!-- <URange
                            v-model:model-value="buyingAmountOfNFT2"
                            :min="1"
                            :max="Number(item.supplyCeiling) - Number(item.totalSupply)"
                            :size="'sm'"
                          /> -->
                        </div>
                        <!-- <div class="w-full flex justify-between items-center text-[10px] font-normal pt-0.5">
                          <span>1</span>
                          <span>{{ Number(item.supplyCeiling) - Number(item.totalSupply) }}</span>
                        </div> -->
                      </div>
                    </div>
                    <div
                      v-else-if="op.id !== 'network'"
                      class="text-lg font-bold"
                    >
                      {{ op.value }}
                    </div>

                    <span v-else>
                      <NuxtImg
                        src="/chains/bnb.svg"
                        class="w-[53px] h-[53px] rounded-full"
                      />
                    </span>
                  </div>
                </div>
              </div>

              <template v-if="!item.end">
                <UButton
                  v-if="isInviter"
                  block
                  :loading="loading"
                  class="h-14 !bg-primary-950 !text-white text-xl font-medium rounded-2xl"
                  @click="onSubmit(item.key)"
                >
                  PAY
                </UButton>

                <UButton
                  v-else-if="isInWhitelist"
                  block
                  :loading="loading"
                  class="h-14 !bg-primary-950 !text-white text-xl font-medium rounded-2xl"
                  @click="onSubmit(item.key)"
                >
                  PAY
                </UButton>
              </template>
              <template v-else>
                <UButton
                  block
                  class="h-14 !bg-primary-950 !text-white text-xl font-medium rounded-2xl"
                >
                  {{ 'Ended' }}
                </UButton>
              </template>
            </template>
          </UTabs>
        </div>
      </div>
    </div>
  </div>
</template>
