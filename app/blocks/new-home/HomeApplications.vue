<template>
  <div class="home-applications">
    <div class="header-section">
      <h2 class="title">
        // Ready to secure the future
      </h2>
      <p class="description">
        Join DeepSafe today and help secure the future of decentralized
        verification.
      </p>
    </div>
    <div class="cards-section">
      <ApplicationCard
        v-for="card in cards"
        :key="card.title"
        :title="card.title"
        :description="card.description"
        :image="card.image"
        :link="card.link"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import ApplicationCard from '~/components/cards/ApplicationCard.vue';

const cards = [
  {
    title: 'Explore Docs',
    description: 'Visit our Gitbook to explore detailed technical documentation and developer resources',
    image: '/images/explore-docs-background.png',
    link: '#',
  },
  {
    title: 'Join Genesis Node',
    description: 'Purchase a Genesis Node NFT to become an early supporter of DeepSafe’s decentralized network',
    image: '/images/genesis-node-background.png',
    link: '#',
  },
  {
    title: 'View whitepapper',
    description: 'Access DeepSafe’s whitepaper for an in-depth understanding of our project and technology',
    image: '/images/view-whitepaper-background.png',
    link: '#',
  },
];
</script>

<style scoped css>
.home-applications {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 60px;
  padding: 80px 0;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
}

.header-section {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  text-align: center;
}

.title {
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  font-size: 24px;
  line-height: 1.4;
  color: #ffffff;
}

.description {
  font-family: 'Poppins', sans-serif;
  font-weight: 300;
  font-size: 16px;
  line-height: 1.4;
  text-align: left;
  letter-spacing: 0.01em;
  color: #c1c1ff;
  opacity: 0.5;
  max-width: 450px;
}

.cards-section {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;
}
</style>
