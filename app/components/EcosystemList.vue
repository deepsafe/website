<script lang="ts" setup>
import { ecosystemList } from '~/utils/ecosystem-data';

const props = withDefaults(
  defineProps<{
    max?: number;
    showTag?: boolean;
    displayList?: string[];
  }>(),
  {
    max: undefined,
    showTag: true,
    displayList: undefined,
  },
);

const ecosystems = computed(() => {
  return [...ecosystemList];
});

const selectedEcosystem = ref('all');

const selectedEcosystemData = computed(() => {
  let list = [];
  if (selectedEcosystem.value === 'all') {
    list = ecosystems.value.reduce<
      { id: string; label: string; img: string; des: string; path?: string }[]
    >((list, item) => {
      return list.concat(item.children);
    }, []);
  } else {
    list
      = ecosystems.value.find(item => item.id === selectedEcosystem.value)
        ?.children ?? [];
  }
  if (props.displayList && props.displayList.length > 0) {
    return list
      .filter(item => props.displayList!.includes(item.id))
      .sort((a, b) => {
        const a1 = props.displayList?.findIndex(s => a.id === s) ?? 0;
        const a2 = props.displayList?.findIndex(s => b.id === s) ?? 0;
        return a1 - a2;
      });
  }
  if (props.max) {
    return list.slice(0, props.max);
  }

  return list;
});

const { $gsap } = useNuxtApp();

const refreshAnimation = () => {
  for (let i = 0; i < 20; i++) {
    $gsap.from(`.ecosystem-list .ecosystem-item-${i}`, {
      // scrollTrigger: `.ecosystem-list.ecosystem-item-${i}`,
      y: '100%',
      duration: 0.3,
      delay: 0.1 * i,
      ease: 'power1.out',
      opacity: 0,
    });
  }
};

watch(selectedEcosystemData, () => {
  refreshAnimation();
});

onMounted(() => {
  $gsap.from(`.ecosystem-list .tag-item`, {
    scrollTrigger: `.ecosystem-list`,
    x: '-100%',
    duration: 0.3,
    ease: 'power1.out',
  });

  for (let i = 0; i < ecosystems.value.length; i++) {
    $gsap.from(`.ecosystem-list .tag-item-${i}`, {
      scrollTrigger: `.ecosystem-list .tag-item-${i}`,
      x: '-100%',
      duration: 0.3,
      delay: 0.1 * i + 0.1,
      ease: 'power1.out',
      opacity: 0,
    });
  }

  refreshAnimation();
});
</script>

<template>
  <div class="ecosystem-list w-full lg:mt-6 mt-3 overflow-hidden min-h-[500px]">
    <div
      v-if="showTag"
      class="w-full lg:py-4 py-2 flex flex-wrap gap-2"
    >
      <div
        class="w-[100px] h-9 border border-white rounded-full cursor-pointer flex items-center justify-center md:text-[24px] md:leading-[24px] text-[12px] leading-[12px]"
        :class="{
          'bg-primary-600 text-white ': selectedEcosystem === 'all',
          'bg-white text-black': selectedEcosystem !== 'all',
        }"
        @click="selectedEcosystem = 'all'"
      >
        All
      </div>

      <div
        v-for="(item, i) in ecosystems"
        :key="item.id"
        class=" min-w-[100px] border border-white rounded-full h-9 cursor-pointer px-4 flex items-center justify-center  text-base leading-5"
        :class="{
          'bg-primary-600 text-white ': selectedEcosystem === item.id,
          'bg-white text-black': selectedEcosystem !== item.id,
          [`tag-item-${i}`]: true,
        }"
        @click="selectedEcosystem = item.id"
      >
        {{ item.label }}
      </div>
    </div>

    <div
      class="w-full grid lg:grid-cols-4 grid-cols-2 lg:gap-4 gap-2 lg:mt-20 mt-10 text-white"
    >
      <EcosystemCard
        v-for="(item, i) in selectedEcosystemData"
        :key="item.id"
        :ecosystem="item"
        :class="{ [`ecosystem-item-${i}`]: true }"
      />
    </div>
  </div>
</template>
