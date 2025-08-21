<template>
  <div class="eco-card">
    <div class="card-content">
      <img
        class="mix-blend-lighten"
        :src="imageUrl"
        alt=""
      >
      <div class="name">
        {{ name }}
      </div>
    </div>
    <div class="label-container">
      <div class="label">
        {{ label }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  imageUrl: string;
  name: string;
  label: string;
}>();
</script>

<style scoped>
.eco-card {
  width: 192px;
  min-width: 192px;
  height: 200px;
  padding: 24px;
  box-sizing: border-box;
  border-radius: 16px;
  border: 1px solid #C1C1FF;
  background-color: #201A46;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  position: relative;
  mix-blend-mode: lighten;
}

.card-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.logo {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
}

.name {
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 1.5;
  color: #ffffff;
  text-align: center;
}

.label-container {
  display: flex;
  justify-content: center;
  align-items: center;
}

.label {
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1;
  color: #c1c1ff;
  opacity: 0.8;
  text-align: center;
}
</style>
