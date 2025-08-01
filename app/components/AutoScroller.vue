<script lang="ts" setup>
const props = withDefaults(
  defineProps<{
    list: { id: string; [key: string]: any }[];
    direction?: 'top' | 'bottom' | 'left' | 'right';
    interval?: number;
    step?: number;
    singleHeight?: number;
  }>(),
  {
    direction: 'top',
    interval: 2000,
    step: 10,
    singleHeight: 0,
  },
);

const emit = defineEmits<{
  (e: 'change', id: string): void; // 返回当前 显示的子节点 id
}>();

const scrollerId = ref('scroller');
const timer = ref<NodeJS.Timeout>();
const position = ref(0);
const isShow = ref(false);

function generateRandomNumber() {
  return (Math.floor(Math.random() * 100000000) + 1).toString();
}
const removeTimer = () => {
  if (timer.value) {
    clearInterval(timer.value);
  }
};

function getItemId(el: HTMLElement) {
  const elChild = el.children[0];
  const elItem = elChild?.children[0];
  const elItemHeight = elItem?.clientHeight || props.singleHeight;

  const els = el.children[1];
  const index = translateY / elItemHeight + 1;

  const _el = els?.children[index > (els.children.length - 1) ? index - (els.children.length - 1) - 1 : index];

  if (_el) {
    const _id = _el.getAttribute('data-item-id');
    console.log(_id);

    emit('change', _id ?? '');
  }
}

let translateY = 0;

const setTimer = () => {
  if (timer.value) {
    removeTimer();
  }

  timer.value = setInterval(async () => {
    const el = document.getElementById(scrollerId.value);

    if (!el) return;
    const elChild = el.children[0];
    const elItem = elChild?.children[0];

    const elItemHeight = elItem?.clientHeight || props.singleHeight;
    const elChildHeight = elChild?.clientHeight || (elItemHeight * props.list.length);

    if (translateY >= (elChildHeight - elItemHeight)) {
      el.style.transition = 'none';
      translateY = ~elItemHeight;
      el.style.transform = `translateY(${~translateY}px)`;

      // el.children[0]!.style!.top = `${elItemHeight}px`;
      await new Promise((resolve) => {
        setTimeout(() => {
          translateY = 0;

          el.style.transition = 'all 0.5s ease-in-out';
          el.style.transform = `translateY(-${translateY}px)`;
          resolve('');
        }, 10);
      });
    } else {
      translateY += elItemHeight;

      el.style.transition = 'all 0.5s ease-in-out';
      el.style.transform = `translateY(-${translateY}px)`;
    }

    getItemId(el);
    removeTimer();

    // update cloned element
    setTimeout(() => {
      const mainEl = el.children[1];
      const el1 = el.children[0];
      const el2 = el.children[2];
      if (mainEl) {
        el.removeChild(el1!);
        el.insertBefore(mainEl.cloneNode(true), mainEl);

        el.removeChild(el2!);
        el.appendChild(mainEl.cloneNode(true));
      }
    }, 50);

    setTimeout(() => {
      setTimer();
    }, props.interval);
  }, props.interval);
};

const init = () => {
  position.value = 0 - props.singleHeight;
  const el = document.getElementById(scrollerId.value);

  if (el) {
    const elChild = el.children[0]!;
    translateY = 0;

    const nodes = elChild.children;
    for (let i = 0; i < nodes.length; i++) {
      nodes[i]!.setAttribute('data-item-id', props.list[i]?.id ?? '');
    }

    if (el.children.length === 1) {
      const el1 = elChild.cloneNode(true) as HTMLElement;
      const el2 = elChild.cloneNode(true) as HTMLElement;

      el1.removeAttribute('id');
      el2.removeAttribute('id');

      // el.style.transition = 'all 0.5s ease-in-out';

      // el.style.height = `${elChild.scrollHeight}px`;
      // el.parentElement.style.width = `${el.children[0].offsetWidth}px`;

      el1.style.position = 'absolute';
      el2.style.position = 'absolute';

      el1.style.top = `-${elChild.scrollHeight}px`;
      el2.style.top = `${elChild.scrollHeight}px`;

      el.insertBefore(el1, el.firstChild);
      el.appendChild(el2);

      getItemId(el);
    }
  }

  setTimer();
};

onMounted(() => {
  scrollerId.value = `scroller-${generateRandomNumber()}`;

  nextTick(() => {
    isShow.value = true;
    setTimeout(() => {
      init();
    }, 300);
  });

  window.addEventListener('resize', init);
});

onUnmounted(() => {
  removeTimer();
  window.removeEventListener('resize', init);
});
</script>

<template>
  <div
    v-show="isShow"
    class="scroller w-full h-full overflow-hidden"
  >
    <div
      :id="scrollerId"
      class="w-full h-full relative"
    >
      <div
        class="w-full h-fit scroller-container"
        :class="{
          'flex flex-col': ['top', 'bottom'].includes(direction),
          'flex flex-row': ['left', 'right'].includes(direction),
        }"
      >
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@keyframes scroller-item-sports {
  from {
    transform: translateY(var(--height));
  }
  to {
    transform: translateY(0);
  }
}
:deep() .scroller-item {
  // opacity: 0;
  // animation: scroller-item-sports 0.5s ease-out;
}
.scroller {
  position: relative;
    border-radius: 20px;
    overflow: hidden;

  .scroller-container {
    display: flex;
    flex-flow: column;
  }

  &::before {
    content: "";
    width: 100%;
    height: 1px;
    position: absolute;
    top: -2px;
    left: 0;
    z-index: 1;
    box-shadow: 0 0 40px 70px #dac8ff;
  }

  &::after {
    content: "";
    width: 100%;
    height: 1px;
    position: absolute;
    bottom: -2px;
    left: 0;
    // background-image: linear-gradient(
    //   180deg,
    //   rgba(228, 214, 255, 0) 0%,
    //   rgba(228, 214, 255, 1) 70%
    // );
    z-index: 1;
    box-shadow: 0 0 40px 70px #c3acff;
  }
}
// * {
//     transition: 0.2s transform linear;
// }
</style>
