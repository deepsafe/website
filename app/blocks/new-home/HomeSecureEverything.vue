<template>
  <div class="secure-everything-container">
    <div class="header">
      <h2 class="title">
        // Secure Everything
      </h2>
      <p class="subtitle">
        Securing Web2, Web3 and Everything Beyond.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.secure-everything-container {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 60px;
  padding: 80px 0;
  width: 1280px; /* Or responsive width */
  margin: 0 auto;
  overflow: hidden;
  border-radius: 10px; /* To contain the blur */
}

.secure-everything-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 50% 9%, rgba(32, 26, 70, 1) 78%, rgba(111, 33, 255, 1) 100%);
  filter: blur(16.25px);
  z-index: -1;
}

.header {
  text-align: flex-start;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.title {
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 24px;
  line-height: 1.4;
  color: #ffffff;
}

.subtitle {
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.4;
  color: #c1c1ff;
  opacity: 0.5;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr); /* Example grid layout */
  gap: 20px;
  width: 100%;
}
</style>
