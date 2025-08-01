export const walletConfig = {
  projectId: '07556f4c9346cbd23fa53dde19889e99',
  metadata: {
    name: 'Bool website',
    description: 'Bool website',
    url: 'https://bool.network/',
    icons: ['https://bool.network/bool_logo_orange_black.svg'],
  },
};

export default defineAppConfig({
  wallet: {
    // Get projectId at https://cloud.walletconnect.com
    projectId: walletConfig.projectId,
  },
  metadata: walletConfig.metadata,
  ui: {
    primary: 'main',
    gray: 'neutral',
    button: {
      default: {
        loadingIcon: 'i-tdesign-loading',
      },
      size: {
        '2xs': 'text-base',
        'xs': 'text-base',
        'sm': 'text-sm',
        'md': 'text-md',
        'lg': 'text-lg',
        'xl': 'text-xl',
      },
    },
    modal: {
      overlay: {
        background: 'bg-black/60',
      },
    },
    tabs: {
      list: {
        background: '!bg-primary-950',
        marker: {
          background: 'bg-primary-500/40 dark:bg-primary-400/40',
        },
        tab: {
          active: '!text-white',
          inactive: '!text-white',
        },
      },
    },
    table: {
      base: 'bg-white dark:bg-gray-800 rounded-lg',
      th: {
        color: 'text-gray-500 dark:text-gray-400',
      },
    },
  },
});
