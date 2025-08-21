<template>
  <div class="application-card">
    <div class="content">
      <h3 class="card-title">
        {{ title }}
      </h3>
      <p class="card-description">
        {{ description }}
      </p>
      <a
        :href="link"
        class="card-button"
      >
        See more
        <icon-arrow-right-card class="arrow-icon" />
      </a>
    </div>
    <div class="image-container">
      <img
        :src="image"
        alt="Card Image"
        class="card-image"
      >
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  title: String,
  description: String,
  image: String,
  link: String,
});
</script>

<style scoped css>
.application-card {
  position: relative;
  width: 100%;
  height: 380px;
  border-radius: 16px;
  border: 0.5px solid #c1c1ff;
  padding: 24px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background-color: #201A46;
}

.content {
  display: flex;
  width: 100%;
  height: 100%;
  flex-grow: 1;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  z-index: 1;
}

.card-title {
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 24px;
  line-height: 1.4;
  color: #ffffff;
}

.card-description {
  flex-grow: 1;
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.4;
  letter-spacing: 0.01em;
  color: #c1c1ff;
}

.card-button {
  display: flex;
  align-items: center;
  flex-direction: row;
  justify-content: center;
  width: 100%;
  gap: 8px;
  background: white;
  border-radius: 40px;
  height: 48px;
  color: #201a46;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 1.5;
  text-decoration: none;
}

.arrow-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
}

.image-container {
  position: absolute;
  bottom: 16px;
  right: -15px;
  width: 283px;
  height: 283px;
  z-index: 0;
  mix-blend-mode: luminosity;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>
