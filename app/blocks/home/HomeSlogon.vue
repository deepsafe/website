<script setup lang="ts">
const { $gsap } = useNuxtApp();

onMounted(() => {
  $gsap.to(`.title`, {
    opacity: 1,
    duration: 0.6,
    y: 0,
    ease: 'rough',
    stagger: 0.2,
  });
});
</script>

<template>
  <section
    class="grow container px-1 md:px-0 mx-auto flex flex-col items-center"
  >
    <div
      class="text-white title translate-y-[100px] opacity-0 text-wihte text-[60px] md:text-[100px] mb-[80px]"
    >
      <span class="font-bold">DeepSafe</span>
    </div>
    <div class="title translate-y-[100px] opacity-0 text-gray-300 font-light text-pretty text-[24px] md:text-[40px] tracking-tight text-center leading-[40px] md:leading-[60px]">
      The world's first original CRVA (Crypto Random Verification Agent) solution integrating MPC, ZKP, TEE, and RingVRF technologies, providing a secure foundation for the future of the CRYPTO and AI world.
    </div>
  </section>
</template>
