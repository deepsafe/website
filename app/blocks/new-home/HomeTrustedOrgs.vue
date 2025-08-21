<template>
  <div class="trusted-orgs-container">
    <div class="header">
      <div class="title-line">
        <span class="title">// Trusted by Leading Organizations</span>
      </div>
      <div class="stats-container">
        <span class="stats-value">70+</span>
        <span class="stats-label">partners</span>
      </div>
    </div>
    <div class="org-grid-container">
      <div
        v-for="(org, index) in organizations"
        :key="index"
        :class="['org-row', index % 2 === 0 ? 'scroll-left' : 'scroll-right']"
        :style="{ animationDuration: org.duration }"
      >
        <OrganizationCard
          v-for="(card, i) in org.cards"
          :key="i"
          :image-url="card.imageUrl"
          :name="card.name"
          :label="card.label"
        />
        <!-- Duplicate for infinite scroll -->
        <OrganizationCard
          v-for="(card, i) in org.cards"
          :key="`duplicate-${i}`"
          :image-url="card.imageUrl"
          :name="card.name"
          :label="card.label"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import OrganizationCard from '~/components/cards/OrganizationCard.vue';

const organizations = ref([
  {
    duration: '20s',
    cards: [
      { imageUrl: '/images/satoshivm.png', name: 'Fractal', label: 'BTC layer 2' },
      { imageUrl: '/images/fractal.png', name: 'Fractal', label: 'BTC layer 2' },
      { imageUrl: '/images/P3/BTC-Layer2/5.png', name: 'Fractal', label: 'BTC layer 2' },
      { imageUrl: '/images/P3/BTC-Layer2/5.png', name: 'Fractal', label: 'BTC layer 2' },
      { imageUrl: '/images/P3/BTC-Layer2/5.png', name: 'Fractal', label: 'BTC layer 2' },
      { imageUrl: '/images/P3/BTC-Layer2/5.png', name: 'Fractal', label: 'BTC layer 2' },
      { imageUrl: '/images/P3/BTC-Layer2/5.png', name: 'Fractal', label: 'BTC layer 2' },
      { imageUrl: '/images/P3/BTC-Layer2/5.png', name: 'Fractal', label: 'BTC layer 2' },
    ],
  },
  {
    duration: '30s',
    cards: [
      { imageUrl: '/images/P3/BTC-Layer2/5.png', name: 'Fractal', label: 'BTC layer 2' },
      { imageUrl: '/images/P3/BTC-Layer2/5.png', name: 'Fractal', label: 'BTC layer 2' },
      { imageUrl: '/images/P3/BTC-Layer2/5.png', name: 'Fractal', label: 'BTC layer 2' },
      { imageUrl: '/images/P3/BTC-Layer2/5.png', name: 'Fractal', label: 'BTC layer 2' },
      { imageUrl: '/images/P3/BTC-Layer2/5.png', name: 'Fractal', label: 'BTC layer 2' },
      { imageUrl: '/images/P3/BTC-Layer2/5.png', name: 'Fractal', label: 'BTC layer 2' },
      { imageUrl: '/images/P3/BTC-Layer2/5.png', name: 'Fractal', label: 'BTC layer 2' },
      { imageUrl: '/images/P3/BTC-Layer2/5.png', name: 'Fractal', label: 'BTC layer 2' },
    ],
  },
]);
</script>

<style scoped>
.trusted-orgs-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80px 0;
  max-width: 1280px;
  margin: 0 auto;
  gap: 60px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.title-line {
  display: flex;
  align-items: center;
}

.title {
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 24px;
  line-height: 1.4;
  color: #ffffff;
}

.stats-container {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 12px;
}

.stats-value {
  font-family: 'ALIBABA Font', sans-serif;
  font-size: 40px;
  line-height: 1;
  color: #c1c1ff;
}

.stats-label {
  font-family: 'Poppins', sans-serif;
  font-size: 16px;
  line-height: 1.4;
  color: #c1c1ff;
}

.org-grid-container {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  overflow: hidden;
}

.org-row {
  display: flex;
  gap: 24px;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

.org-row.scroll-left {
  animation-name: scroll-left;
}
.org-row.scroll-right {
  animation-name: scroll-right;
}

@keyframes scroll-left {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}
@keyframes scroll-right {
  from {
    transform: translateX(-50%);
  }
  to {
    transform: translateX(0);
  }
}
</style>
