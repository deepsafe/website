// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  ssr: true,
  future: {
    compatibilityVersion: 4,
  },

  devtools: { enabled: true },
  devServer: {
    host: '0.0.0.0',
    port: 4005,
  },
  nitro: {
    compressPublicAssets: true,
  },
  app: {
    head: {
      title: 'DeepSafe',
      meta: [
        { charset: 'utf-8' },
        {
          name: 'viewport',
          content:
            'width=device-width,initial-scale=1.0,user-scalable=no,minimum-scale=1,maximum-scale=1',
        },
        {
          name: 'apple-mobile-web-app-capable',
          content: 'yes',
        },
        {
          name: 'apple-mobile-web-app-title',
          content: 'DeepSafe',
        },
        { hid: 'description', name: 'description', content: '' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/x-icon',
          href: '/deepsafe.svg',
        },
        {
          rel: 'apple-touch-icon',
          href: '/deepsafe.svg',
        },
      ],
    },
  },

  // runtimeConfig: {
  //   public: {
  //     baseUrl: '',
  //     network: '',
  //   },
  // },
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
    {
      path: '~/blocks',
      pathPrefix: false,
    },
  ],
  css: ['~/assets/styles/main.scss'],
  colorMode: {
    preference: 'light',
    disableTransition: true,
  },

  plugins: ['~/plugins/api'],

  modules: [
    '@pinia/nuxt',
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/fonts',
    '@vueuse/nuxt',
    '@hypernym/nuxt-gsap',
    'nuxt-svgo',
    '@nuxt/image',
    '@nuxt/ui',
  ],

  svgo: {
    componentPrefix: 'icon',
    defaultImport: 'component',
    svgo: false,
  },

  eslint: {
    config: {
      stylistic: {
        semi: true,
        indent: 2,
        braceStyle: '1tbs',
      },
      autoInit: false,
    },
  },
  compatibilityDate: '2024-07-25',
});
