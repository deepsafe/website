<script setup lang="ts">
const list = [
  { title: 'AI Infra', icons: ['/images/ai/1.jpg', '/images/ai/3.jpg', '/images/ai/2.png'] },
  { title: 'AI Agents', icons: ['/images/ai/4.jpg', '/images/ai/5.png', '/images/ai/6.jpg'] },
];
</script>

<template>
  <div class="card-container w-full md:h-[768px] h-[500px] md:pt-[140px] pt-[90px] -mt-5 relative rounded-t-3xl z-[1] bg-black overflow-hidden">
    <div class="page-size flex flex-col items-center justify-center text-center">
      <p class=" md:text-6xl text-3xl font-bold leading-none text-primary-300">
        Decentralized AI
      </p>

      <p class=" md:text-lg text-sm font-normal leading-none whitespace-pre-wrap text-primary-300 md:pt-8 pt-5">
        {{ 'Anytime, anywhere, think independently.' }}
      </p>

      <div class="md:pt-[100px] pt-12 flex md:gap-9 gap-4">
        <div
          v-for="(item, index) in list"
          :key="index"
          class="flex flex-col items-center"
        >
          <p class=" text-white md:text-xl text-md md:leading-6 leading-4 font-normal pb-2.5">
            {{ item.title }}
          </p>
          <div class="flex items-center">
            <div
              v-for="(icon, i) in item.icons"
              :key="i"
              class=" md:w-[100px] w-[60px] md:h-[100px] h-[60px] rounded-full bg-primary first:ml-0 md:-ml-5 -ml-2.5 border-[0.5px] border-primary-950/10 overflow-hidden"
            >
              <NuxtImg
                :src="icon"
                :alt="`${item.title} ${i + 1}`"
                class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.card-container {

  @apply flex flex-col items-center ;
    &::before {
      content: '';
      @apply w-full h-20 bg-primary-500 absolute top-0 rounded-full -translate-y-[70%];
      filter: blur(130px);
    }

    &::after {
      content: '';
           @apply w-full h-20 bg-primary-500 absolute bottom-0 rounded-full translate-y-[70%];
      filter: blur(130px);
    }
}
</style>
