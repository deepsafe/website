<script setup lang="ts">
import { ethers } from 'ethers';
import { ERC20Api } from '~/utils/api/evm/erc20-api';
import { MintApi } from '~/utils/api/evm/mint-api';
import { formatAmount } from '~/utils/helpers';

const props = withDefaults(
  defineProps<{
    type?: 'guardian' | 'verifier';
  }>(),
  {
    type: 'guardian',
  },
);

const { network, isConnected } = useWallet();
// const router = useRouter();

const mintApi = new MintApi(network.rpcUrl);

const allowMint = computed(() => {
  // return router.currentRoute.value.query?.allowMint?.toString() === '1';
  return true;
});

const { data: tokenInfo } = useAsyncData(
  'pay-token',
  async () => {
    const usdt = await mintApi.payUsdtAddress();

    const erc20 = new ERC20Api(network.rpcUrl, usdt);
    const decimals = await erc20.decimals();
    const symbol = await erc20.symbol();
    return { address: usdt, decimals, symbol };
  },
  {
    server: false,
    immediate: true,
  },
);

const { data: mintPrice } = useAsyncData(
  'nfts-price',
  async () => {
    if (!tokenInfo.value) return { nft1: '15000', nft2: '800' };
    const price = await mintApi.mintNftPrice();
    const price2 = await mintApi.mintNft2Price();
    return {
      nft1: ethers.formatUnits(price, tokenInfo.value.decimals),
      nft2: ethers.formatUnits(price2, tokenInfo.value.decimals),
    };
  },
  {
    server: false,
    lazy: true,
    watch: [tokenInfo],
    deep: true,
  },
);

const { data: nodeSaleCount } = useAsyncData(
  'node-sale-count',
  async () => {
    const totalSupply = await mintApi.nft1TotalSupply();
    const supplyCeiling = await mintApi.nft1SupplyCeiling();

    const totalSupply2 = await mintApi.nft2TotalSupply();
    const supplyCeiling2 = await mintApi.nft2SupplyCeiling();
    return { totalSupply, supplyCeiling, totalSupply2, supplyCeiling2 };
  },
  {
    server: false,
  },
);

const videoSrc = computed(() => {
  return props.type === 'guardian'
    ? '/images/guardian.mp4'
    : '/images/verifier.mp4';
});

const supplyCeiling = computed(() => {
  return props.type === 'guardian'
    ? '400'
    : nodeSaleCount.value?.supplyCeiling2 || '0';
});

const price = computed(() => {
  return props.type === 'guardian'
    ? mintPrice.value?.nft1 ?? '15000'
    : mintPrice.value?.nft2 ?? '800';
});
</script>

<template>
  <div
    class="card-container w-full md:min-h-[1082px] min-h-[800px] md:pt-[120px] pt-[60px] pb-10 -mt-5 relative rounded-t-3xl z-[1] bg-[#241C35] overflow-hidden"
  >
    <div class="page-size">
      <!-- <UButton @click="test">
        test
      </UButton> -->
      <p
        class="lg:text-5xl md:text-4xl text-3xl font-bold leading-none text-primary-200 whitespace-pre-wrap"
      >
        {{ 'Build the Future of \nCrypto Random Verification Network' }}
      </p>

      <div class="w-full lg:pt-10 md:pt-6 pt-4">
        <div class="w-full lg:aspect-[3.04/1] bg-black rounded-[30px] p-2">
          <div class="w-full h-full flex lg:flex-row flex-col">
            <div class="h-full aspect-[1/1] rounded-[24px]">
              <ClientOnly>
                <video
                  width="100%"
                  height="100%"
                  autoplay
                  loop
                  muted
                  playsinline
                >
                  <source
                    :src="videoSrc"
                    type="video/mp4"
                  >
                </video>
              </ClientOnly>
            </div>
            <div class="grow lg:p-4 p-2 flex flex-col justify-between">
              <div v-if="type === 'guardian'">
                <p
                  class="md:text-lg text-xl font-light text-white/80 whitespace-pre-wrap"
                >
                  <span>
                    {{ 'Unlock your ownership of a CRVA node by acquiring a ' }}
                  </span>
                  <span class="font-bold text-primary-200">
                    {{ `Guardian NFT ` }}
                  </span>
                  <span>{{ 'valued at ' }}</span>
                  <span class="font-bold text-primary-200">
                    {{ `$${formatAmount(price)}.` }}
                  </span>
                </p>
                <br>
                <p
                  class="lg:text-lg text-xl font-light text-white whitespace-pre-wrap"
                >
                  <span>{{ 'Become ' }}</span>
                  <span class="font-bold text-primary-200">
                    {{ `1 of ${formatAmount(supplyCeiling)} ` }}
                  </span>
                  <span>
                    {{
                      `blockchain guardians and join DeepSafe\’s network safeguarding.`
                    }}
                  </span>
                </p>
              </div>
              <div v-else-if="type === 'verifier'">
                <p
                  class="lg:text-lg text-sm font-light text-white/80 whitespace-pre-wrap"
                >
                  <span>
                    {{ 'Acquire a ' }}
                  </span>
                  <span class="font-bold text-primary-200">
                    {{ `Verifier NFT ` }}
                  </span>
                  <span>{{ 'valued at ' }}</span>
                  <span class="font-bold text-primary-200">
                    {{ `$ ${price} ` }}
                  </span>
                  <span>{{ 'to become ' }}</span>
                  <span class="font-bold text-primary-200">
                    {{ `1 of ${formatAmount(supplyCeiling)} ` }}
                  </span>
                  <span>
                    {{
                      'blockchain security verifiers, building a robust decentralized consensus with DeepSafe.'
                    }}
                  </span>
                </p>
              </div>
              <br>

              <!-- <p class="text-base font-light text-white/50 leading-5 italic">
                <span v-if="type === 'guardian'">
                  {{
                    '* Enjoy the best available discount with an average token price at $0.15, making this a one-time, limited offer.'
                  }}
                </span>
                <span v-else-if="type === 'verifier'">
                  {{
                    '* Enjoy the best available discount with an average token price at $0.4, making this a one-time, limited offer.'
                  }}
                </span>
              </p> -->
            </div>
          </div>
        </div>
      </div>

      <div class="w-full md:pt-8 pt-6">
        <!-- <p class=" text-center md:text-3xl text-xl md:pb-6 mb-3">
          {{ "Rules & Benefits" }}
        </p> -->
        <div class="w-full flex md:flex-row flex-col md:gap-6 gap-3">
          <div class="md:w-1/2 w-full">
            <p
              class="md:text-[40px] md:leading-10 text-2xl leading-5 md:pb-6 pb-3 text-primary-200"
            >
              Rules
            </p>
            <div class="md:pb-10 pb-5 text-white/60">
              <div>
                <p class="text-base font-normal leading-5 text-start">
                  <template v-if="type === 'guardian'">
                    <span>
                      <span>
                        {{ '1. The total purchasable supply is limited to ' }}
                      </span>
                      <span class="font-bold text-primary-200">{{
                        `${supplyCeiling}.`
                      }}</span>
                    </span>
                    <br>
                    <br>
                    <span>
                      <span>
                        {{
                          '2. By referring others to purchase a Guardian NFT, you can earn a '
                        }}
                      </span>
                      <span class="font-bold text-primary-200">
                        {{ `Bonus NFT ` }}
                      </span>
                      <span>
                        {{
                          `for free (with a theoretically maximum supply of ${supplyCeiling}).`
                        }}
                      </span>
                    </span>
                    <br>
                    <br>
                    <span>
                      <span>{{ '3. Referrers must hold ' }}</span>
                      <span class="font-bold text-primary-200">
                        {{ `at least one ` }}
                      </span>
                      <span>
                        {{ 'Guardian NFT to activate the invitation codes.' }}
                      </span>
                    </span>
                  </template>
                  <template v-else-if="type === 'verifier'">
                    <span>
                      <span>
                        {{
                          '1. The total purchasable supply is limited to '
                        }}
                      </span>
                      <span class="font-bold text-primary-200">
                        {{ `${formatAmount(supplyCeiling)}.` }}
                      </span>
                    </span>
                    <br>
                    <br>
                    <span>
                      <span>{{ '2. Referrers must hold ' }}</span>
                      <span class="font-bold text-primary-200">
                        {{ `at least one ` }}
                      </span>
                      <span>{{ 'Verifier NFT to activate the invitation codes.' }}</span>
                    </span>
                  </template>
                </p>
              </div>
            </div>
          </div>
          <div class="md:w-1/2 w-full">
            <p
              class="md:text-[40px] md:leading-10 text-2xl leading-5 md:pb-6 pb-3 text-primary-200"
            >
              Benefits
            </p>
            <div class="md:pb-10 pb-5 text-white/60">
              <div>
                <p
                  class="text-base font-normal leading-5 text-start whitespace-pre-line"
                >
                  <template v-if="type === 'guardian'">
                    <span>
                      <span>{{ '1. Each ' }}</span>
                      <span class="font-bold text-primary-200">{{
                        `Guardian NFT `
                      }}</span>
                      <span>{{ 'will receive an airdrop of ' }}</span>
                      <span class="font-bold text-primary-200">{{
                        ` 100,000 tokens `
                      }}</span>
                      <span>{{
                        ', with the tokens locked for one year and released linearly over the following year.'
                      }}</span>
                    </span>
                    <br>
                    <br>
                    <span>
                      <span>{{ '2. Each ' }}</span>
                      <span class="font-bold text-primary-200">{{
                        `Bonus NFT `
                      }}</span>
                      <span>{{ 'will receive an airdrop of ' }}</span>
                      <span class="font-bold text-primary-200">{{
                        `5,000 tokens `
                      }}</span>
                      <span>{{
                        '(which will be locked for one year and released linearly over the following year) and '
                      }}</span>
                      <span class="font-bold text-primary-200">{{
                        `$750 cashback.`
                      }}</span>
                    </span>
                    <br>
                    <br>
                    <span>
                      {{
                        '3. Both Guardian NFTs and Bonus NFTs can be traded and gifted, with bundled benefits transferring along with the NFTs.'
                      }}
                    </span>
                    <br>
                    <br>
                    <span>{{
                      '4. Both Guardian NFT and Bonus NFT holders are entitled to receive future airdrops from the DeepSafe ecosystem.'
                    }}</span>
                  </template>
                  <template v-else-if="type === 'verifier'">
                    <span>
                      <span>
                        {{ '1. Each Verifier NFT will receive an airdrop of ' }}
                      </span>
                      <span class="font-bold text-primary-200">
                        {{ '5,000 tokens, ' }}
                      </span>
                      <span>
                        {{ 'with the tokens locked for one year and released linearly over the following year. All 5,000 tokens can be staked to any DeepSafe nodes.' }}
                      </span>
                    </span>
                    <br>
                    <br>
                    <span>
                      <span>
                        {{ '2. You will receive ' }}
                      </span>
                      <span class="font-bold text-primary-200">
                        {{ '$80 cashback ' }}
                      </span>
                      <span>
                        {{ 'for each successful Verifier NFT referral.' }}
                      </span>
                    </span>
                    <br>
                    <br>
                    <span>
                      {{ '3. All Verifier NFTs can be traded and gifted, with bundled benefits transferring along with the NFTs.' }}
                    </span>
                    <br>
                    <br>
                    <span>
                      {{ '4. All the Verifier NFT holders are entitled to receive future airdrops from the DeepSafe ecosystem.' }}
                    </span>
                  </template>
                </p>
                <br>
              </div>
            </div>
          </div>
        </div>
      </div>

      <NodeAssets
        v-if="isConnected && allowMint"
        :type="type"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.card-container {
  @apply flex flex-col items-center;
  // &::before {
  //   content: '';
  //   @apply w-full h-20 bg-primary-500 absolute top-0 rounded-full -translate-y-[70%];
  //   filter: blur(130px);
  // }

  &::after {
    content: '';
    @apply w-full h-40 bg-primary-500 absolute bottom-0 rounded-full translate-y-[60%];
    filter: blur(150px);
    z-index: -1;
  }
}
</style>
