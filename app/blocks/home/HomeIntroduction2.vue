<script setup lang="ts">
const businessList = computed(() => {
  return [
    {
      id: 'bridge',
      title: 'Bridge',
      des: 'Do not trust, just use it.',
      icon: 'IconBridge',
      path: '/bridge',
      className: ' border border-white/40 backdrop-blur-[10px] bg-white/70 text-primary-900',
    },
    {
      id: 'restaking',
      title: 'Restaking',
      des: 'Flexible Restaking',
      icon: 'IconRestaking',
      path: '/restaking',
      className: ' border border-white/40 backdrop-blur-[10px] bg-primary text-primary-900',
    },
    {
      id: 'stablecoin',
      title: 'Stablecoin',
      des: '',
      icon: 'IconStablecoin',
      path: '/stablecoin',
      className: ' border border-white/40 backdrop-blur-[10px] bg-[#040B34]/40 text-white',
    },
    {
      id: 'ai',
      title: 'AI',
      des: '',
      icon: 'IconAi',
      path: '/ai',
      className: ' border border-white/40 backdrop-blur-[10px] bg-[#1F0C4D]/40 text-white',
    },
  ];
});

const { $gsap } = useNuxtApp();
// const router = useRouter();

// const toPage = (info: (typeof businessList.value)[0]) => {
//   if (info.path) {
//     router.push(info.path);
//   }
// };
onMounted(() => {
  for (let i = 0; i < 4; i++) {
    $gsap.from(`.home-3 .item-${i}`, {
      scrollTrigger: `.home-3`,
      duration: 1,
      y: 100,
      delay: i * 0.3,
    });
  }
});
</script>

<template>
  <div
    class="home-3"
    :class="
      [
        'w-full md:h-[1273px] h-[750px] md:pt-[96px] pt-[50px] pb-10 flex flex-col items-center -mt-5 relative rounded-t-3xl z-[2] overflow-hidden ',
        ' bg-primary-200',
      ].join(' ')
    "
  >
    <div class="page-size flex flex-col items-center justify-center text-center z-10">
      <p class="md:text-6xl text-3xl font-light leading-none text-primary-900">
        The Fields under
      </p>
      <p class="md:text-6xl text-3xl font-bold leading-none text-primary-950">
        DeepSafe's Guard
      </p>

      <div
        class="w-full grid grid-cols-2 md:gap-[18px] gap-3 md:pt-10 pt-5"
      >
        <div
          v-for="(item, i) in businessList"
          :key="item.id"
          class="w-full aspect-[1.265/1] rounded-3xl  md:p-6 p-2 text-start"
          :class="`item-${i} ${item.className}`"
        >
          <div class=" h-full flex flex-col justify-between">
            <component
              :is="item.icon"
              class="md:w-[90px] md:h-[90px] w-[40px] h-[40px]"
            />
            <div class="flex flex-col">
              <p class="md:text-[50px] text-[24px] font-bold leading-tight ">
                {{ item.title }}
              </p>
              <p
                v-if="item.des"
                class=" md:text-base text-xs font-normal md:leading-5 leading-4 pt-1"
              >
                {{ item.des }}
              </p>
            </div>
            <span>
              <UIcon
                name="line-md:arrow-right"
                class=" text-3xl"
              />
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="w-full h-full absolute xl:top-[15%] lg:top-[8%] md:top-[6%] top-[6%] left-0 overflow-hidden">
      <NuxtImg
        src="/images/introduction-cover1.png"
        class="w-full absolute bottom-0"
      />
      <NuxtImg
        src="/images/introduction-cover2.png"
        class="w-full absolute xl:bottom-52 lg:bottom-40 md:bottom-32 bottom-20 scale-[1.3]"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
