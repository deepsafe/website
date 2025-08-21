<template>
  <div class="recent-news">
    <div class="header">
      <h2>// Recent news</h2>
      <button class="view-all-button">
        View all
        <icon-arrow-right-card class="arrow-icon" />
      </button>
    </div>
    <div class="news-list">
      <NewsCard
        v-for="(news, index) in newsItems"
        :key="index"
        :date="news.date"
        :title="news.title"
        :tags="news.tags"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const newsItems = ref([
  {
    date: 'May, 6 2025',
    title: 'To make Bitcoin the foundation for the truly decentralized and trustless',
    tags: ['Name'],
  },
  {
    date: 'May, 6 2025',
    title: 'To make Bitcoin the foundation for the truly decentralized and trustless',
    tags: ['Name'],
  },
  {
    date: 'May, 6 2025',
    title: 'To make Bitcoin the foundation for the truly decentralized and trustless',
    tags: ['Name', 'Name'],
  },
]);
</script>

<style scoped lang="scss">
.recent-news {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80px 0;
  width: 100%;
  margin: 0 auto;
  max-width: 1280px;

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    margin-bottom: 60px;

    h2 {
      font-family: 'Poppins', sans-serif;
      font-weight: 500;
      font-size: 24px;
      line-height: 1.4;
      color: #FFFFFF;
    }

    .view-all-button {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      height: 48px;
      padding: 14px 24px;
      border-radius: 40px;
      background: #FFFFFF;
      color: #201A46;
      font-family: 'Poppins', sans-serif;
      font-weight: 400;
      font-size: 16px;
      line-height: 1.5;
      border: none;
      cursor: pointer;

      .arrow-icon {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 32px;
        height: 32px;
      }

      svg {
        width: 16px;
        height: 16px;
      }
    }
  }

  .news-list {
    width: 100%;
    border-top: 0.5px solid #C1C1FF;
  }
}
</style>
