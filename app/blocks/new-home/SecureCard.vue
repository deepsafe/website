<template>
  <div class="card-container">
    <div class="card-header">
      <img
        :src="icon"
        alt="Web2 & Real world"
        class="card-icon"
      >
      <h3 class="card-title">
        {{ title }}
      </h3>
    </div>
    <p class="card-description">
      {{ description }}
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps({
  icon: String,
  title: String,
  description: String,
});
</script>

<style scoped>
.card-container {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 13px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(193, 193, 255, 0.5);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.card-icon {
  width: 80px;
  height: 80px;
}

.card-title {
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
  font-size: 32px;
  line-height: 1.4;
  color: #ffffff;
}

.card-description {
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.4;
  letter-spacing: 0.01em;
  color: #c1c1ff;
  max-width: 314px;
}
</style>
