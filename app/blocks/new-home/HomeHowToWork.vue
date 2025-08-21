<template>
  <section class="how-deepsafe-works">
    <div class="container">
      <div class="content">
        <div class="text-section">
          <h2 class="title">
            // How Deepsafe Works
          </h2>
          <p class="subtitle">
            Advanced cryptographic verification in three simple steps
          </p>
        </div>
        <div class="image-section">
          <img
            src="/images/how-deepsafe-works.png"
            alt="How Deepsafe Works - Three Step Process"
            class="process-image"
          >
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Component logic can be added here if needed
</script>

<style scoped lang="scss">
.how-deepsafe-works {
  background: #201A46;
  padding: 80px 0;
  position: relative;
  overflow: hidden;
  width: 100%;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0;
}

.content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}

.text-section {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding-bottom: 40px;
  text-align: center;
}

.title {
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 24px;
  line-height: 1.4;
  color: #FFFFFF;
  margin: 0;
  text-align: center;
}

.subtitle {
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.4;
  color: #C1C1FF;
  opacity: 0.5;
  margin: 0;
  text-align: center;
}

.image-section {
  width: 100%;
  max-width: 1280px;
  height: 720px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.process-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
}

// Responsive design
@media (max-width: 768px) {
  .how-deepsafe-works {
    padding: 60px 0;
  }

  .container {
    padding: 0 20px;
  }

  .title {
    font-size: 20px;
  }

  .subtitle {
    font-size: 14px;
  }

  .image-section {
    height: 400px;
  }
}

@media (max-width: 480px) {
  .how-deepsafe-works {
    padding: 40px 0;
  }

  .title {
    font-size: 18px;
  }

  .subtitle {
    font-size: 13px;
  }

  .image-section {
    height: 300px;
  }
}
</style>
