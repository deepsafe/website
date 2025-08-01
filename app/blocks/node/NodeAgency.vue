<script setup lang="ts">

</script>

<template>
  <div
    class=" w-full md:h-[1082px] h-[700px] md:pt-[106px] pt-[56px] -mt-5 relative rounded-t-3xl z-[1] bg-[#EBE3FF] overflow-hidden"
  >
    <div class="page-size">
      <p
        class="md:text-6xl text-3xl font-bold text-center leading-none text-primary-950 md:pb-8 pb-4"
      >
        Agency Recruitment
      </p>

      <div class="w-full md:pt-12 pt-6">
        <div class="w-full aspect-[2.68/1] bg-[#CFBBFF] rounded-[30px] p-9">
          <div class="w-full h-full flex">
            <div class="h-full aspect-[1.31/1] pt-11 pb-[54px] pl-1 pr-[74px]">
              <NuxtImg
                src="/images/users.png"
                alt="users"
                class="h-full w-auto"
              />
            </div>

            <div class="grow flex flex-col items-center ">
              <div class="w-full h-full overflow-hidden">
                <p class=" text-base font-light text-primary-800 leading-none">
                  <span>{{ 'Become a DHC Node agency for Bool Network and play a key role in our ecosystem.' }}</span>
                </p>

                <p class=" text-base font-bold text-primary-900 leading-5 md:pt-6 pt-3">
                  <span>{{ 'To qualify, your entity must.' }}</span>
                </p>

                <p class=" text-base font-light text-primary-800 leading-none whitespace-pre-wrap">
                  <span>{{ '- Comply with legal requirements in your jurisdiction.' }}</span>
                  <br>
                  <span>{{ '- Submit the necessary documents to the Bool Network Foundation, including a business license and proof of successful node setup.' }}</span>
                </p>
              </div>

              <DynamicPrimaryButton
                :icon="'arrow-r'"
                label-class=" text-xl font-bold leading-5 text-white"
                class="!w-full !h-[60px] !rounded-[16px] !bg-primary-950 !justify-between !text-white !px-4"
              >
                APPLY NOW
              </DynamicPrimaryButton>
            </div>
          </div>
        </div>
      </div>

      <div class="w-full md:pt-[52px] pt-[26px] text-white text-center" />
    </div>
  </div>
</template>

<style lang="scss" scoped>

</style>
