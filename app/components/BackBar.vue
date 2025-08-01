<script lang="ts" setup>
import DynamicPrimaryButton from './buttons/DynamicPrimaryButton.vue';

defineProps<{
  title?: string;
  path?: string;
}>();

const router = useRouter();
// const { $localePath } = useNuxtApp();
const back = () => {
  router.back();
  // router.push($localePath("/" ?? props.path));
};
</script>

<template>
  <div class="w-full lg:h-[42px] h-[21px] flex items-center cursor-pointer">
    <DynamicPrimaryButton
      :icon="'arrow-l'"
      class="!w-[102px] !h-10 !text-base font-normal !bg-primary-300 !text-primary-950 !p-2.5 "
      :icon-size="20"
      label-class="!text-base !leading-4 !ms-3"
      @click="back"
    >
      {{ title ?? "BACK" }}
    </DynamicPrimaryButton>
  </div>
</template>

<style scoped lang="scss"></style>
