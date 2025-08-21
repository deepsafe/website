<script lang="ts" setup>
const props = defineProps<{
  ecosystem: {
    id: string;
    label: string;
    img: string;
    des: string;
    path?: string;
  };
}>();
const toPage = () => {
  if (props.ecosystem.path) {
    window.open(props.ecosystem.path);
  }
};
</script>

<template>
  <div
    class="card"
    @click="toPage"
  >
    <div class="card-image-wrapper">
      <img
        :src="ecosystem.img"
        :alt="ecosystem.label"
        class="card-image"
        lazy
      >
    </div>
    <div class="card-label-wrapper">
      <div class="card-label">
        {{ ecosystem.label }}
      </div>
    </div>
    <div class="card-description-wrapper">
      <span class="card-description">{{ ecosystem.des }}</span>
    </div>
  </div>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  height: 200px;
  width: 192px !important;
  cursor: pointer;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  border-radius: 1rem;
  border: 0.5px solid #c1c1ff;
  background-color: rgba(204, 206, 239, 0.1);
  padding: 1.5rem 1.5rem 4rem;
  backdrop-filter: blur(50px);
}

.card-image-wrapper {
  height: 5rem;
  width: 5rem;
  overflow: hidden;
  border-radius: 9999px;
}

.card-image {
  display: block;
  height: 100%;
  width: 100%;
  object-fit: cover;
}

.card-label-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.card-label {
  text-align: center;
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.5rem;
  color: white;
}

.card-description-wrapper {
  position: absolute;
  bottom: 1rem;
  border-radius: 20px;
  background-color: rgba(204, 206, 239, 0.4);
  padding: 0 1.5rem;
  backdrop-filter: blur(50px);
}

.card-description {
  font-size: 1rem;
  font-weight: 400;
  line-height: 1rem;
  opacity: 0.5;
}
</style>
