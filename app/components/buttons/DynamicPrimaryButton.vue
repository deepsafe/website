<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '#imports';

const props = defineProps<{
  label?: string;
  icon?: 'arrow-b' | 'arrow-r' | 'arrow-l';
  iconSize?: number;
  labelClass?: HTMLAttributes['class'];
}>();

const isShow = ref({
  btn: false,
  arrow: false,
});

const btnIcon = computed(() => {
  switch (props.icon) {
    case 'arrow-b':
      return 'line-md:arrow-down';
    case 'arrow-r':
      return 'line-md:arrow-right';
    case 'arrow-l':
      return 'line-md:arrow-left';
    default:
      return undefined;
  }
});
onMounted(() => {
  isShow.value.btn = true;
});
</script>

<template>
  <Transition
    name="btn"
    @after-enter="isShow.arrow = true"
  >
    <div
      v-if="isShow.btn"
      class="btn w-fit rounded-full bg-primary-950/70 backdrop-blur-[10px] md:py-4 py-2 md:pl-8 pl-4 md:pr-6 pr-3 flex items-center justify-center text-[#C2AAFF] overflow-hidden text-center cursor-pointer"
    >
      <span
        v-if="['arrow-r', 'arrow-b'].includes(icon ?? '')"
        :class="
          cn(
            'md:text-[30px] text-xl me-3 whitespace-nowrap leading-none', labelClass)
        "
      >
        <slot>{{ label }}</slot>
      </span>

      <template v-if="btnIcon">
        <Transition
          :name="`icon-${icon}`"
          :delay="500"
        >
          <span
            v-show="isShow.arrow"
            class="flex items-center justify-center"
            :class="{ [`icon-${icon}`]: true }"
          >
            <UIcon
              :name="btnIcon"
              class="md:text-3xl text-xl"
              :style="{ fontSize: `${iconSize}px` }"
            /></span>
        </Transition>

        <!-- placeholder  -->
        <span
          v-if="!isShow.arrow"
          class="flex items-center justify-center opacity-0"
          :class="{ [`icon-${icon}`]: true }"
        >
          <UIcon
            :name="btnIcon"
            class="md:text-3xl text-xl"
            :style="{ fontSize: `${iconSize}px` }"
          /></span>
      </template>

      <span
        v-if="['arrow-l'].includes(icon ?? '')"
        :class="
          cn(
            'md:text-[30px] text-xl ms-3 whitespace-nowrap leading-none', labelClass)
        "
      >
        <slot>{{ label }}</slot>
      </span>
    </div>
  </Transition>
</template>

<style lang="scss" scoped>
.btn {
  transition: all 0.3s ease-in-out;

  &:hover {
    transform: translateY(2px) scale(1.01);
    .icon-arrow-r {
      animation: arrow-r-animation 1s ease-in-out;
    }
    .icon-arrow-b {
      animation: arrow-b-animation 1s ease-in-out;
    }
    .icon-arrow-l {
      animation: arrow-l-animation 1s ease-in-out;
    }
  }
}
</style>
