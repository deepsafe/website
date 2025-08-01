<script setup lang="ts">
//  {
//   x: 'https://x.com/DeepSafe_AI',
//   telegram: 'https://t.me/DeepSafe_chat1',
// };

const { isLG } = useDevice();
const showMenu = ref(false);
const isShow = ref(false);

const router = useRouter();

const allowMint = computed(() => {
  // return router.currentRoute.value.query?.allowMint?.toString() === '1';
  return true;
});

const socials = [
  { icon: 'IconTwitter', path: 'https://x.com/DeepSafe_AI' },
  { icon: 'IconTelegram', path: 'https://t.me/DeepSafe_chat1' },
];

const navs = computed(() => {
  return [
    // {
    //   id: 'airdrop',
    //   label: 'Airdrop',
    //   path: '/airdrop',
    // },
    // {
    //   id: 'nodes',
    //   label: 'Nodes',
    //   path: '/nodes',
    // },
    {
      id: 'nodes',
      label: 'Genesis Nodes',
      children: [
        { id: 'guardian', label: 'Guardian NFT', path: '/guardian' },
        // { id: 'verifier', label: 'Verifier NFT', path: '/verifier' },
      ],
    },
    // {
    //   id: 'campaign',
    //   label: 'Campaign',
    //   path: 'https://campaign.bool.network',
    // },
    {
      id: 'products',
      label: 'Products',
      children: [
        {
          id: 'bridge',
          label: 'ChainSwift',
          path: 'https://app.chainswift.io',
        },
        { id: 'stablecoin', label: 'HelloBTU', path: 'https://hellobtu.com/' },
        { id: 'restaking', label: 'Restaking(Coming soon)', path: '' },
      ],
    },
    { id: 'ecosystem', label: 'Ecosystem', path: '/ecosystem' },
    // {
    //   id: 'developer',
    //   label: 'Developer',
    //   path: 'https://docs.bool.network',
    // },
    // {
    //   id: 'explorer',
    //   label: 'Explorer',
    //   children: [
    //     {
    //       id: 'deepsafe',
    //       label: 'DeepSafe',
    //       path: 'https://scan.deepsafe.network/',
    //     },
    //     {
    //       id: 'dhcNodes',
    //       label: 'DHC Nodes',
    //       path: 'https://scan.deepsafe.network/dhcs',
    //     },
    //   ],
    // },
    {
      id: 'community',
      label: 'Community',
      children: [
        {
          id: 'twitter',
          label: 'Twitter',
          path: 'https://x.com/DeepSafe_AI',
        },
        {
          id: 'telegram',
          label: 'Telegram',
          path: 'https://t.me/DeepSafe_Official',
        },
        {
          id: 'discord',
          label: 'Discord',
          path: 'http://discord.com/invite/5pH4VmN4BE',
        },
        {
          id: 'medium',
          label: 'Medium',
          path: 'https://medium.com/@DeepSafe_Official',
        },
        {
          id: 'youtube',
          label: 'Youtube',
          path: 'https://www.youtube.com/@DeepSafe_official',
        },
        {
          id: 'github',
          label: 'GitHub',
          path: 'https://github.com/deepsafe',
        },
        {
          id: 'gitbook',
          label: 'GitBook',
          path: 'https://docs.deepsafe.network/',
        },
      ],
    },
  ];
});
function onToggleMenu() {
  showMenu.value = !showMenu.value;
}
const toPage = (path: string) => {
  if (path) {
    if (path.startsWith('http')) {
      window.open(path);
    } else {
      router.push(path);
    }
    if (showMenu.value) {
      onToggleMenu();
    }
  }
};

const dropdownItems = (info: (typeof navs.value)[0]): any[] => {
  return (
    info.children?.map((item) => {
      return [
        {
          label: item.label,
          disabled: !item.path,
          click: () => {
            toPage(item.path);
          },
        },
      ];
    }) ?? []
  );
};

const currentPage = computed(() => {
  const base = router.currentRoute.value.name;
  return base?.toString() || '';
});

watch(isLG, () => {
  showMenu.value = false;
});
let _overflow = '';
watch(showMenu, () => {
  if (showMenu.value) {
    _overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = _overflow;
  }
});

onMounted(() => {
  isShow.value = true;
});
</script>

<template>
  <div class="w-full fixed top-[10px] flex justify-center px-2.5 z-50">
    <div
      v-show="isShow"
      class="header-bar lg:w-fit w-full md:rounded-xl rounded-lg bg-black/70 lg:px-3 px-2 lg:py-2.5 py-2 backdrop-blur-[10px]"
    >
      <div class="flex justify-between lg:h-full gap-6">
        <div
          class="h-full flex justify-center items-center cursor-pointer"
          @click="toPage('/')"
        >
          <IconLogo class="h-8 md:h-11" />
          <IconLogoText class="xl:ms-2 ms-1" />
        </div>

        <div
          v-if="isLG"
          class="xl:px-6 lg:px-3 h-full"
        >
          <div class="h-full flex items-center xl:gap-6 lg:gap-3 text-nowrap">
            <div
              v-for="item in navs"
              :key="item.id"
              class="h-full flex items-center justify-center"
              @click="toPage(item.path ?? '')"
            >
              <template v-if="(item.children?.length ?? 0) > 0">
                <UDropdown
                  :items="dropdownItems(item)"
                  mode="click"
                  :ui="{
                    wrapper: 'h-full ',
                    trigger: 'h-full flex items-center',
                    base: 'backdrop-blur-[10px]',
                    width: 'min-w-full w-auto',
                    rounded: 'rounded-none rounded-b-lg',
                    divide: 'divide-none',
                    shadow: 'shadow-none',
                    background: 'bg-black/90 dark:bg-black/90  mt-[-8px]',
                    ring: 'ring-0',
                    item: {
                      rounded: 'rounded-none ',
                      inactive: 'text-white',
                      active:
                        'bg-primary dark:bg-primary text-white dark:text-white',
                    },
                    arrow: {
                      shadow: 'before:shadow-none shadow-none',
                      ring: 'ring-0 before:ring-0',
                    },
                  }"
                  :popper="{
                    offsetDistance: 17,
                    placement: 'bottom-end',
                    strategy: 'absolute',
                  }"
                >
                  <div
                    :class="{ ' !text-primary': currentPage === item.id }"
                    class="text-primary-200 cursor-pointer"
                  >
                    {{ item.label }}
                  </div>
                </UDropdown>
              </template>
              <template v-else>
                <div
                  :class="{ ' !text-primary ': currentPage === item.id }"
                  class="text-primary-200 cursor-pointer"
                >
                  {{ item.label }}
                </div>
              </template>
              <!-- <a
                :href="item.path"
                class="text-lg font-normal leading-5 text-primary-200"
              >
                <span>{{ item.label }}</span>
              </a> -->
            </div>
          </div>
        </div>

        <div class="flex">
          <div
            v-show="!['verifier', 'guardian'].includes(currentPage)"
            class="flex items-center gap-3"
          >
            <a
              v-for="(item, index) in socials"
              :key="index"
              :href="item.path"
              target="_blank"
            >
              <component :is="item.icon" />
            </a>
          </div>

          <div
            v-if="['verifier', 'guardian'].includes(currentPage) && allowMint"
            class="flex items-center justify-center"
          >
            <ConnectWalletButton />
          </div>

          <div
            v-if="!isLG"
            class="ml-4 flex items-center"
          >
            <div
              class="menu-btn h-5 w-5 flex flex-col justify-around overflow-hidden"
              :class="{ 'menu-btn-open': showMenu }"
              @click="onToggleMenu"
            >
              <div class="menu-btn-item1 w-5 h-0.5 bg-primary-200" />
              <div class="menu-btn-item2 w-5 h-0.5 bg-primary-200" />
              <div class="menu-btn-item3 w-5 h-0.5 bg-primary-200" />
            </div>
          </div>
        </div>
      </div>

      <Transition
        name="menu"
        :duration="600"
      >
        <div
          v-if="showMenu"
          class="overflow-y-auto w-full max-h-[50vh]"
        >
          <div class="w-full border-t border-white/40 mt-5 pt-5 pb-5 pr-3">
            <div class="flex flex-col items-end gap-3">
              <div
                v-for="item in navs"
                :key="item.id"
                class="w-full flex"
                @click="toPage(item.path ?? '')"
              >
                <div
                  v-if="item.children"
                  class="w-full p-2 border border-white/40 rounded-lg relative"
                >
                  <p class="text-sm font-medium pb-2 absolute text-white">
                    {{ item.label }}
                  </p>
                  <div class="w-full space-y-3">
                    <div
                      v-for="c in item.children"
                      :key="c.id"
                      class="w-full select-none"
                      @click="toPage(c.path ?? '')"
                    >
                      <p
                        class="text-end text-lg font-normal text-primary-200 hover:bg-primary/20 rounded-lg"
                        :class="{
                          ' opacity-60': !c.path,
                          ' !text-primary ': currentPage === item.id,
                        }"
                      >
                        <span> {{ c.label }}</span>
                        <UIcon
                          name="icon-park-outline:share"
                          class="text-sm ms-1"
                        />
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  v-else
                  class="w-full"
                >
                  <p
                    class="w-full text-lg font-normal leading-5 text-primary-200 text-end"
                    :class="{
                      ' opacity-60': !item.path,
                      ' !text-primary ': currentPage === item.id,
                    }"
                  >
                    <span>{{ item.label }}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@keyframes header-animation {
  0% {
    min-width: 0px;
    max-width: 10px;
    max-height: 10px;
    overflow: hidden;
    border-radius: 100%;
    transform: translateY(-100px);
    filter: blur(10px);
    box-shadow: 0px 0px 10px 5px #fff;
    @apply bg-primary;
  }
  25% {
    min-width: 0px;

    max-width: 20px;
    max-height: 20px;
    overflow: hidden;
    transform: translateY(20px);
    filter: blur(4px);
    border-radius: 100%;
    box-shadow: 0px 0px 10px 5px #fff;
    @apply bg-primary;
  }
  45% {
    min-width: 0px;
    max-width: 30px;
    max-height: 30px;
    overflow: hidden;
    filter: blur(2px);
    box-shadow: 0px 0px 10px 5px #fff;
    @apply bg-primary;
  }
  55% {
    min-width: 0px;
    max-width: 40px;
    max-height: 64px;
    overflow: hidden;
    transform: translateY(0px);
    filter: blur(0px);
    @apply md:rounded-xl rounded-lg;
  }

  100% {
    min-width: 0px;
    overflow: hidden;
    max-width: 800px;
    max-height: 64px;
  }
}

.header-bar {
  animation: header-animation 2s ease-in-out;
  position: relative;
}

.menu-enter-active,
.menu-leave-active {
  transition: max-height 0.5s ease, opacity 0.5s ease;
  overflow: hidden;
}

.menu-enter-from,
.menu-leave-to {
  max-height: 0;
  opacity: 0;
}

.menu-leave-from,
.menu-enter-to {
  max-height: 50vh;
  opacity: 1;
}

.menu-btn {
  .menu-btn-item1,
  .menu-btn-item2 {
    transition: transform linear 0.3s;
  }

  .menu-btn-item3 {
    opacity: 1;
    transition: 0.4s;
  }
  &.menu-btn-open {
    @apply items-center justify-center relative;

    .menu-btn-item1 {
      @apply absolute;
      transform: rotateZ(45deg);
    }

    .menu-btn-item2 {
      @apply absolute;

      transform: rotateZ(-45deg);
    }

    .menu-btn-item3 {
      @apply absolute;
      opacity: 0;
      transition: 0.4s;
    }
  }
}
</style>
