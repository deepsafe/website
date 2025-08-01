<script setup lang="ts">
const props = withDefaults(defineProps<{ isHover: boolean }>(), { isHover: false });
const { $gsap } = useNuxtApp();
const floatCard = ref(null);
let animate: any;
onMounted(() => {
  animate = $gsap.to(floatCard.value, {
    duration: 8,
    repeat: -1,
    x: 60,
    yoyo: true,
    delay: Math.random(),
    ease: 'power1.inOut',
  });
});

watch(() => props.isHover, (value) => {
  if (value) {
    onHover();
  } else {
    onLeave();
  }
});
function onHover() {
  animate.pause();
  $gsap.to(floatCard.value, {
    duration: 0.4,
    opacity: 0.5,
    x: -10,
    ease: 'power2.out',
  });
}

function onLeave() {
  $gsap.to(floatCard.value, {
    duration: 0.4,
    opacity: 0.25,
    ease: 'power2.out',
  });
  animate.invalidate(); // Reset animation to start
  animate.restart(); // Restart from beginning
}
</script>

<template>
  <div
    ref="floatCard"
  >
    <slot />
  </div>
</template>
