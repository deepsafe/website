<script setup lang="ts">
const socials = [
  { icon: 'IconTwitterPurple', path: 'https://x.com/DeepSafe_AI' },
  { icon: 'IconTelegramPurple', path: 'https://t.me/DeepSafe_chat1' },
];
</script>

<template>
  <div class="card-container w-full h-auto min-h-[1024px]  md:pt-[187px] pt-[90px] -mt-5 relative rounded-t-3xl z-[4] bg-black overflow-hidden">
    <div class="page-size min-h-[1024px] flex flex-col items-center justify-center text-center">
      <p class="md:text-6xl text-3xl font-bold leading-none text-white">
        Ecosystem
      </p>

      <div class="md:pt-6 pt-3 grow md:pb-20 pb-10">
        <div>
          <EcosystemList
            :max="12"
            :show-tag="true"
          />
        </div>

        <div class="w-full  md:pt-20 pt-10">
          <NuxtLink to="/ecosystem">
            <DynamicPrimaryButton :icon="'arrow-r'">
              View All
            </DynamicPrimaryButton>
          </NuxtLink>
        </div>
      </div>

      <div class="flex gap-5 pb-[125px]">
        <a
          v-for="(item, index) in socials"
          :key="index"
          :href="item.path"
          target="_blank"
        >
          <component :is="item.icon" />
        </a>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.card-container {
  @apply flex flex-col items-center ;
    &::before {
      content: '';
      @apply w-full h-56 bg-primary-300 absolute top-0 rounded-full -translate-y-[50%];
      filter: blur(140px);
    }

}
</style>
