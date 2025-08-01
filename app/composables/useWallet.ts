import {
  createWeb3Modal,
  defaultConfig,
  useDisconnect,
  useWalletInfo,
  useWeb3Modal,
  useWeb3ModalAccount,
  useWeb3ModalProvider,
} from '@web3modal/ethers/vue';
import { BrowserProvider } from 'ethers';
import type { AppKit } from '@web3modal/base';
import type { EthersStoreUtilState } from '@web3modal/scaffold-utils/ethers';
import { walletConfig } from '~/app.config';
import { BaseEvmApi } from '~/utils/api/evm/baseEvmApi';
import { ChainConfig } from '@/utils/api/evm/chains';

let isInit = false;
let web3Modal: AppKit<EthersStoreUtilState, number> | undefined;

export default function useWallet() {
  const { currentRoute } = useRouter();
  const defaultChain = currentRoute.value.query?.testnet ? ChainConfig.bsc_testnet : ChainConfig.bsc;

  const network = {
    chainId: Number(defaultChain.id),
    name: defaultChain.label,
    currency: defaultChain.token,
    explorerUrl: defaultChain.scanUrl,
    rpcUrl: defaultChain.rpcUrl,
  };

  if (!isInit || !web3Modal) {
    web3Modal = createWeb3Modal({
      ethersConfig: defaultConfig({
        metadata: walletConfig.metadata,
        auth: { email: false, socials: [] },
        chains: [network],
        defaultChainId: network.chainId,
        rpcUrl: network.rpcUrl,
      }),
      themeMode: 'light',
      themeVariables: {
        '--w3m-accent': '#b39ae9',
        '--w3m-border-radius-master': '1.5px',
        '--w3m-z-index': 9999,
        '--w3m-font-family': 'DM Sans',
        '--w3m-font-size-master': '12',
      },
      chainImages: {
        [Number(defaultChain.id)]: 'https://deepsafe.network/chains/bnb.svg',
      },
      defaultChain: network,
      chains: [network],
      projectId: walletConfig.projectId,
      enableSwaps: false,
      enableOnramp: false,
    });

    isInit = true;
  }

  const colorMode = useColorMode();
  web3Modal.setThemeMode(colorMode.value === 'dark' ? 'dark' : 'light');

  const { address, isConnected, chainId } = useWeb3ModalAccount();
  const { walletProvider } = useWeb3ModalProvider();
  const modal = useWeb3Modal();
  const { disconnect } = useDisconnect();
  const _walletInfo = useWalletInfo();
  // const address = ref('0x12fDB836a91Bf713445C370E2A0D3192754b8ff4');
  const walletInfo = computed(() => {
    return {
      label: _walletInfo.walletInfo.value?.name ?? '',
      icon: _walletInfo.walletInfo.value?.icon ?? '',
      chain: 'evm',
      accounts: address.value ? [{ address: address.value ?? '' }] : [],
      provider: walletProvider.value,
      chainId: chainId.value?.toString(),
    };
  });

  async function switchNetwork(chain: number) {
    if (chain === Number(chainId.value)) return true;
    if (!walletProvider.value) {
      throw new Error('Wallet provider is not available.');
    }

    try {
      await walletProvider.value?.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: `0x${chain.toString(16)}` }],
      });
      return true;
    } catch (err: any) {
      if (err.code === 4902) {
        const network = BaseEvmApi.chianList.find(
          item => Number(item.id) === chain,
        );
        if (!network) {
          throw new Error('There is no wallet in the current network.');
        }

        await walletProvider.value // Or window.ethereum if you don't support EIP-6963.
          .request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: `0x${chain.toString(16)}`,
                chainName: network.label,
                rpcUrls: [network.rpcUrl] /* ... */,
                blockExplorerUrls: [network.scanUrl],
                nativeCurrency: {
                  name: network.token,
                  symbol: network.token,
                  decimals: 18,
                },
              },
            ],
          });

        return await switchNetwork(chain);
      } else {
        throw err;
      }
    }
  }

  // Sign message
  async function signMessage(message: string) {
    if (!isConnected) {
      return;
    }
    const provider = new BrowserProvider(walletProvider.value!);
    const signer = await provider.getSigner();
    const signature = await signer?.signMessage(message);
    return signature;
  }

  /**
   *
   * Add the token to wallet
   *
   * @param token
   * @param provider Wallet Provider
   */
  async function addTokenToWallet(
    token: {
      address: string;
      symbol: string;
      decimals: number | string;
      icon: string;
    },
    provider: any,
  ): Promise<void> {
    await provider // Or window.ethereum if you don't support EIP-6963.
      .request({
        method: 'wallet_watchAsset',
        params: {
          type: 'ERC20',
          options: {
            address: token.address,
            symbol: token.symbol,
            decimals: Number(token.decimals),
            image: token.icon,
          },
        },
      });
  }

  // watch(address, () => {
  //   if (!address.value) {
  //     navigateTo('/');
  //   }
  // });

  return {
    modal,
    network: defaultChain,
    walletInfo: walletInfo,
    address,
    isConnected,
    walletProvider,
    chainId,
    open: modal.open,
    disconnect,
    signMessage,
    switchNetwork,
    addTokenToWallet,
  };
}
