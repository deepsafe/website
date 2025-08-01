<script lang="ts" setup>
withDefaults(
  defineProps<{
    title?: string;
    showClose?: boolean;
    ui?: any;
  }>(),
  {
    showClose: true,
    title: undefined,
  },
);
const emit = defineEmits<{
  (e: 'closed'): void;
}>();
const modal = useModal();

const onClose = () => {
  modal.close();
  emit('closed');
};
</script>

<template>
  <UModal :ui="ui ?? { width: `w-full !max-w-[420px]` }">
    <div
      class="w-full rounded-[10px] overflow-hidden bg-light dark:bg-dark px-5 py-5 relative"
    >
      <div
        v-if="showClose"
        class="absolute top-5 right-4 cursor-pointer"
        @click="onClose"
      >
        <IconClose class=" text-gray-900 dark:text-gray-100" />
      </div>
      <div
        v-if="title"
        class="w-full pb-5 text-center text-lg font-medium text-ellipsis overflow-hidden text-nowrap"
      >
        <span>{{ title ?? "" }}</span>
      </div>
      <div class="w-full">
        <slot />
      </div>
    </div>
  </UModal>
</template>
