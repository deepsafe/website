<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    type?: 'guardian' | 'verifier';
  }>(),
  {
    type: 'guardian',
  },
);

// const currentEl = ref();

const videoSrc = computed(() => {
  return props.type === 'guardian'
    ? '/images/guardian.mp4'
    : '/images/verifier.mp4';
});

function onExplore() {
  // const elSize = useElementSize(currentEl);
  // if (elSize.height.value) {
  //   window?.scrollTo({ top: elSize.height.value - 100 });
  // }

  window?.scrollTo({ top: window.document.body.clientHeight });
}
</script>

<template>
  <div
    ref="currentEl"
    class="w-full overflow-hidden bg-gradient-to-b from-[#fabdd2] to-[#422790] relative"
  >
    <div
      class="w-full md:min-h-[982px] min-h-[800px] mx-auto  md:pt-[168px] pt-[100px] md:pb-20 pb-10 z-20 relative"
    >
      <div
        class="page-size h-full flex lg:flex-row flex-col justify-between lg:gap-7 md:gap-5 gap-4"
      >
        <div class="lg:w-1/2 w-full text-white z-10">
          <p class="md:text-6xl text-4xl">
            <span class="font-light text-primary-300 leading-none">What is A</span>
            <br>
            <span
              class="font-bold text-white leading-none text-nowrap whitespace-pre-wrap"
            >{{ 'DeepSafe CRVA \nNode' }}</span>
            <span class="font-light text-primary-300 leading-none">?</span>
          </p>

          <p class="text-lg leading-5 font-light text-white pt-4">
            <span>{{ 'The core service of DeepSafe is implemented through the ' }}</span>
            <span class="text-xl font-bold">
              {{
                'Cryptographic Random Verification Agent (CRVA) '
              }}
            </span>
            <span>
              {{
                'equipped with cutting-edge technologies, including '
              }}
            </span>
            <span class="text-xl font-bold">{{
              'Ring VRF (based on Zero Knowledge Proofs), Multi Party Computation (MPC), '
            }}</span>
            <span>{{ 'and ' }}</span>
            <span class="text-xl font-bold">{{
              'Trusted Execution Environments (TEE) '
            }}
            </span>
          </p>
          <br>

          <p class="text-lg leading-5 font-light text-white">
            <span>
              {{
                'The CRVA uses Ring VRF to randomly select a small subset of nodes from the network’s verification nodes, forming a verification committee tasked with data verification. This design ensures the randomness, unpredictability, and distributed consensus of the verification process, thereby achieving trustless verification. '
              }}
            </span>
            <!-- <span class="text-xl font-bold">{{
                'stablecoins, restaking, and cross-chain bridges. '
              }}</span> -->
          </p>
        </div>

        <div class="lg:w-1/2 w-full">
          <div
            class="w-full md:h-auto h-[140px] md:aspect-[0.813/1] border border-[#8064C0]/80 p-1.5 bg-[#000000]/40 backdrop-blur-[14px] rounded-[30px]"
          >
            <div class="w-full h-full flex md:flex-col flex-row items-center">
              <div
                class="md:grow md:w-full md:h-auto w-auto h-full md:aspect-auto aspect-[1/1] rounded-[30px] overflow-hidden"
              >
                <div class="w-full h-full overflow-hidden">
                  <!-- <NuxtImg
                      src="/images/node-pioneer.png"
                      alt="node pioneer"
                      class=" w-full h-full object-cover"
                    /> -->
                  <ClientOnly>
                    <video
                      width="100%"
                      height="100%"
                      class="object-cover min-h-full"
                      autoplay
                      loop
                      muted
                      playsinline
                    >
                      <source
                        :src="videoSrc"
                        type="video/mp4"
                      >
                    </video>
                  </ClientOnly>
                </div>
              </div>
              <div
                class="md:py-4 py-2 md:w-auto grow flex items-center justify-center"
              >
                <DynamicPrimaryButton
                  :icon="'arrow-b'"
                  class="!bg-black/50"
                  @click="onExplore"
                >
                  Explore
                </DynamicPrimaryButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="w-full absolute top-0 left-0  md:h-[982px] h-[800px] flex-grow grid place-items-center z-[1]">
      <IconKeyShadow class="scale-[2] col-start-1 row-start-1" />
      <svg
        v-for="i in 6"
        :key="i"
        :style="{ '--index': 6 - i }"
        class="col-start-1 row-start-1 shield"
        width="32px"
        height="38px"
        version="1.1"
        viewBox="0 0 323 404"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        fill="#000"
      >
        <path
          d="M161.59651,404 C159.147235,404 156.666336,403.456901 154.153812,402.370704 C151.641288,401.284506 149.575871,400.235971 147.957561,399.225097 C119.774546,381.295741 96.1683801,366.091704 77.1390647,353.612986 C58.1097494,341.134268 42.9648135,329.656599 31.704257,319.179977 C20.4437006,308.703356 12.3445186,297.766056 7.40671116,286.368077 C2.46890372,274.970098 0,261.315121 0,245.403145 L0,88.1621271 C0,76.4770428 1.8538588,67.9654021 5.5615764,62.6272049 C9.26929401,57.2890078 16.746888,52.5457631 27.9943584,48.3974708 C35.9790373,45.3954172 43.9108267,42.4113759 51.7897266,39.445347 C59.6686265,36.479318 67.5513432,33.4925476 75.4378767,30.4850357 C83.3244101,27.4775238 91.2082173,24.4405372 99.0892982,21.3740759 C106.970379,18.3076146 114.883085,15.2722655 122.827415,12.2680285 C130.771745,9.26379161 138.677362,6.28684609 146.544267,3.33719196 C149.205099,2.38090143 151.74325,1.58563013 154.158719,0.95137808 C156.574188,0.317126027 159.053452,0 161.59651,0 C164.141749,0 166.592114,0.314396887 168.947605,0.943190661 C171.303096,1.57198444 173.811258,2.36998487 176.472091,3.33719196 C184.45677,6.04886511 192.421274,8.87679961 200.365605,11.8209955 C208.309935,14.7651913 216.193197,17.7683366 224.01539,20.8304313 C231.837584,23.8925259 239.689221,26.9573498 247.570302,30.0249027 C255.451383,33.0924557 263.331919,36.1709252 271.211909,39.2603113 C279.0919,42.3496974 287.024234,45.3954172 295.008913,48.3974708 C306.265108,52.685495 313.744337,57.4636727 317.446602,62.7320039 C321.148867,68.0003351 323,76.4770428 323,88.1621271 L323,245.403145 C323,261.315121 320.598162,275.069985 315.794487,286.667737 C310.990812,298.265489 302.990866,309.334879 291.794649,319.875908 C280.598432,330.416937 265.486212,341.891332 246.457987,354.299092 C227.429762,366.706853 203.69001,381.682188 175.238729,399.225097 C173.489559,400.235971 171.358712,401.284506 168.846188,402.370704 C166.333664,403.456901 163.917105,404 161.59651,404 Z M161.59651,393.788651 C163.400205,393.788651 165.311861,393.242823 167.331476,392.151167 C169.351092,391.059511 170.992302,390.057371 172.255107,389.144747 C196.531934,372.922741 217.516525,359.146044 235.208881,347.814656 C252.901237,336.483268 267.474748,325.970077 278.929414,316.275081 C290.384081,306.580085 298.853489,296.235009 304.33764,285.239851 C309.82179,274.244693 312.563865,260.965791 312.563865,245.403145 L312.563865,90.0059339 C312.563865,81.342553 311.528976,75.0366029 309.459197,71.0880837 C307.389418,67.1395644 303.344735,63.9644834 297.325146,61.5628405 C293.346983,59.9733895 287.264691,57.5799341 279.078268,54.3824741 C270.891846,51.1850141 261.70543,47.6185744 251.519021,43.683155 C241.332613,39.7477356 231.146204,35.8095871 220.959795,31.8687095 C210.773386,27.9278318 201.589697,24.3854086 193.408727,21.2414397 C185.227757,18.0974708 179.093665,15.7853437 175.006452,14.3050584 C172.171138,13.2177691 169.571374,12.3084198 167.207159,11.5770104 C164.842944,10.845601 162.972727,10.4798962 161.59651,10.4798962 C160.093794,10.4798962 158.127613,10.8133971 155.697967,11.4803988 C153.268322,12.1474006 150.700182,13.0889537 147.993548,14.3050584 C144.035014,15.7853437 137.933093,18.0952875 129.687783,21.2348898 C121.442473,24.374492 112.223888,27.9092737 102.032026,31.8392348 C91.840165,35.7691958 81.6810188,39.7340899 71.5545877,43.733917 C61.4281566,47.7337441 52.2739109,51.3029129 44.0918506,54.4414235 C35.9097902,57.5799341 29.7762439,59.9537397 25.6912115,61.5628405 C19.6607178,63.9732166 15.6105816,67.150481 13.5408028,71.0946336 C11.471024,75.0387862 10.4361345,81.342553 10.4361345,90.0059339 L10.4361345,245.403145 C10.4361345,260.965791 13.1809361,274.276897 18.6705391,285.336462 C24.1601422,296.396028 32.5973808,306.808787 43.9822548,316.574741 C55.3671289,326.340694 69.9057439,336.886089 87.5980999,348.210927 C105.290456,359.535765 126.404817,373.180372 150.941184,389.144747 C152.075309,390.057371 153.651634,391.059511 155.670159,392.151167 C157.688684,393.242823 159.664135,393.788651 161.59651,393.788651 Z"
        />
      </svg>
      <IconKey class="scale-[1.5] absolute col-start-1 row-start-1 " />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.shield {
  animation: fadeIn linear 12s infinite reverse;
}

@keyframes fadeIn {
  0% {
    fill-opacity: calc(1 - 0.15 * var(--index));
    transform: scale(calc(pow(var(--index), 1.6 + var(--index) * 0.1)));
  }
  100% {
    fill-opacity: calc(0.85 - 0.15 * var(--index));
    transform: scale(calc(pow(var(--index) + 1, 1.7 + var(--index) * 0.1)));
  }
}
</style>
