<template>
  <div class="news-card">
    <div class="date">
      {{ date }}
    </div>
    <div class="content">
      <div class="title">
        {{ title }}
      </div>
      <div class="tags">
        <span
          v-for="tag in tags"
          :key="tag"
          class="tag"
        >{{ tag }}</span>
      </div>
    </div>
    <icon-arrow-right-news class="arrow-icon" />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  date: string;
  title: string;
  tags: string[];
}>();
</script>

<style scoped lang="scss">
.news-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 40px 24px;
  border-bottom: 0.5px solid #C1C1FF;
  width: 1280px;
  .arrow-icon {
    width: 32px;
    height: 32px;
  }

  .date {
    font-family: 'Poppins', sans-serif;
    font-weight: 500;
    font-size: 16px;
    line-height: 1.4;
    color: rgba(193, 193, 255, 0.5);
    width: 332px;
  }

  .content {
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin-right: 80px;
    flex-grow: 1;

    .title {
      font-family: 'Poppins', sans-serif;
      font-weight: 500;
      font-size: 24px;
      line-height: 1.4;
      color: #FFFFFF;
    }

    .tags {
      display: flex;
      gap: 8px;

      .tag {
        padding: 8px 24px;
        border-radius: 20px;
        background-color: rgba(255, 255, 255, 0.2);
        backdrop-filter: blur(50px);
        font-family: 'Poppins', sans-serif;
        font-weight: 500;
        font-size: 16px;
        line-height: 1;
        color: #FFFFFF;
      }
    }
  }
}
</style>
