<script lang="ts" setup>
const props = defineProps<{
  ecosystem: {
    id: string;
    label: string;
    img: string;
    des: string;
    path?: string;
  };
}>();
const toPage = () => {
  if (props.ecosystem.path) {
    window.open(props.ecosystem.path);
  }
};
</script>

<template>
  <div
    class="w-full bg-[#1C1C1C] rounded-[20px] p-5 cursor-pointer flex flex-col items-center gap-4"
    @click="toPage"
  >
    <div
      class="overflow-hidden md:w-[88px] md:h-[88px] w-[44px] h-[44px] rounded-full"
    >
      <div class="bg-black w-full h-full">
        <img
          :src="ecosystem.img"
          :alt="ecosystem.label"
          class="object-fill block w-full h-full"
          lazy
        >
      </div>
    </div>
    <div class="flex flex-col justify-center">
      <div class="text-base font-normal leading-4">
        {{ ecosystem.label }}
      </div>
    </div>
  </div>
</template>
