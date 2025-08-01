<script lang="ts" setup>
</script>

<template>
  <div
    class="ecosystem-page bg-black min-h-screen w-full lg:pt-[154px] lg:pb-[px] pt-[95px] pb-[104px] overflow-x-hidden"
  >
    <div class="w-full  pb-[80px]">
      <div class="page-size">
        <BackBar />
        <div class="md:pt-[92px] pt-[45px] md:pb-10 pb-5">
          <p class=" md:text-6xl text-3xl font-normal text-white text-center">
            Ecosystem
          </p>
        </div>
        <EcosystemList />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.ecosystem-page {
  @apply flex flex-col items-center ;
    &::before {
      content: '';
      @apply w-full h-56 bg-primary-300 absolute top-0 rounded-full -translate-y-[50%];
      filter: blur(140px);
    }

}
</style>
