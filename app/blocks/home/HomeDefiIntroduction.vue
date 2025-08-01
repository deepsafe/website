<script setup lang="ts">
const scrollSingleHeight = ref(230);
const list = [
  { id: 'restaking', img: '/images/DeFi/restaking-transparent.png', selectedImg: '/images/DeFi/restaking-highlighted.png' },
  { id: 'bridge', img: '/images/DeFi/bridge-transparent.png', selectedImg: '/images/DeFi/bridge-highlighted.png' },
  { id: 'layer2', img: '/images/DeFi/layer2-transparent.png', selectedImg: '/images/DeFi/layer2-highlighted.png' },
  { id: 'oracle', img: '/images/DeFi/oracle-transparent.png', selectedImg: '/images/DeFi/oracle-highlighted.png' },
];

const currentTag = ref('');

const onResize = () => {
  const el = document.getElementById('scroll-bar');

  if (el) {
    const rect = el.getBoundingClientRect();
    scrollSingleHeight.value = Number(rect.height.toFixed(0));
  }
};

const onScroll = (id: string) => {
  currentTag.value = id;
};

onMounted(() => {
  setTimeout(() => {
    onResize();
  }, 500);
  window.addEventListener('resize', onResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', onResize);
});
</script>

<template>
  <div
    :class="
      [
        'w-full md:h-[768px] h-[500px] md:pt-[140px] pt-[70px] flex flex-col items-center -mt-5 relative rounded-t-3xl z-[2] overflow-hidden px-5',
        ' bg-gradient-to-b from-[#E3D4FF] to-[#C2AAFF]',
      ].join(' ')
    "
  >
    <div class="page-size h-full flex flex-col items-center justify-center text-center">
      <p class="md:text-6xl text-3xl font-bold leading-none text-black">
        DeFi on Bitcoin
      </p>

      <p
        class=" max-w-[664px] md:text-lg text-sm font-normal leading-none whitespace-pre-wrap text-black md:pt-5 pt-4 z-30"
      >
        {{
          'More Possible than Ever'
        }}
      </p>
      <div class="grow flex items-center -mt-10">
        <ClientOnly>
          <div class="">
            <div
              id="scroll-bar"
              class="max-w-[800px] w-full h-fit aspect-[6.233/1] flex items-center justify-between relative "
            >
              <div
                class="w-[41.5%] h-fit aspect-[1.611/1]  md:rounded-[24px] rounded-[10px] flex justify-center items-center overflow-hidden"
              >
                <NuxtImg
                  src="/images/DeFi/bitcoin.png"
                  class="w-full h-full"
                />
              </div>
              <div class=" w-full h-full absolute top-0 left-0 flex items-center justify-center">
                <div
                  class="w-[32.75%] h-fit aspect-[2.874/1] bg-black/70 rounded-full z-30 backdrop-blur-[28px] flex items-center md:pl-5 pl-2 md:pr-4 pr-1.5"
                  style="box-shadow: 0 0 21px 16px #fff;"
                >
                  <img
                    src="/deepsafe-white.svg"
                    class="md:w-14 md:h-8 w-7 h-4"
                  >
                  <p class="md:pl-2.5 pl-1 text-white md:text-2xl text-sm font-medium md:leading-7 leading-4">
                    DeepSafe
                  </p>
                </div>
              </div>
              <div
                class="w-[41.5%] h-fit aspect-[1.487/1]  flex items-center "
              >
                <div class="w-full h-[300%] overflow-hidden">
                  <AutoScroller
                    :list="list"
                    :single-height="scrollSingleHeight"
                    :step="scrollSingleHeight / 8"
                    @change="onScroll"
                  >
                    <div
                      v-for="(item, index) in list"
                      :key="index"
                      class="item w-full aspect-[1.487/1] overflow-hidden md:py-2 py-1"
                    >
                      <div class="item w-full relative  ">
                        <NuxtImg
                          :src="item.img"
                          class="w-full h-full transition-[0.3s] md:rounded-[24px] rounded-[12px] overflow-hidden"
                          :class="{ ' opacity-0': item.id === currentTag }"
                        />

                        <NuxtImg
                          v-show="item.id === currentTag"
                          :src="item.selectedImg"
                          class="current-img w-full h-full absolute top-0 left-0 md:rounded-[24px] rounded-[18px] overflow-hidden"
                        />
                      </div>
                    </div>
                  </AutoScroller>
                </div>
                <!-- <img class="w-full h-full" :src="stablecoinWhite" /> -->
              </div>
            </div>
          </div>
        </ClientOnly>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@keyframes show-tag {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.current-img {
  animation: show-tag 0.5s linear;
}

@keyframes scroll-animation {
  from{
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

#scroll-bar{
  animation: scroll-animation 0.5s linear;
}
</style>
