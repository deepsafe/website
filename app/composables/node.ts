import { BrowserProvider, ethers } from 'ethers';
import { ERC20Api } from '~/utils/api/evm/erc20-api';
import { MintApi } from '~/utils/api/evm/mint-api';
import { ERC721Api } from '~/utils/api/evm/erc721-api';

export function useNode() {
  const { address, network, walletProvider, switchNetwork } = useWallet();
  // const address = ref('0x37910868d61CCA40d1640DEC1c9B235e985cDCB3');
  const mintApi = new MintApi(network.rpcUrl);
  const { data: guardianNfts, status } = useAsyncData(
    'node-guardian-nft',
    async () => {
      if (!address.value) {
        return [];
      }
      const nft = await mintApi.guardianNftAddress();

      const nftApi = new ERC721Api(network.rpcUrl, nft);
      const nfts = await nftApi.tokensOfOwner(address.value);

      if (nfts.length === 0) {
        return [];
      }

      // const url = await nftApi.tokenURI(0);
      // console.log(url);

      // const imageDataReq = await fetch(url);
      // const imageData = await imageDataReq.json();
      // console.log(imageData);

      return nfts.map(id => ({
        id,
        address: nft,
        img: {
          url: 'https://deepsafe.network/images/guardian.mp4',
          name: 'Guardian',
          des: '"<Guardian> is a transferable NFT asset that represents ownership of a DeepSafe CRVA node and shares the same limited supply of 400 units as the genesis CRVA nodes"',
        },
      }));
    },
    {
      server: false,
      watch: [address],
      lazy: true,
      immediate: true,
    },
  );

  const { data: verifierNfts } = useAsyncData(
    'node-verifier-nft',
    async () => {
      if (!address.value) {
        return [];
      }
      const nft = await mintApi.verifierNftAddress();
      const nftApi = new ERC721Api(network.rpcUrl, nft);
      const nfts = await nftApi.tokensOfOwner(address.value);

      if (nfts.length === 0) {
        return [];
      }

      // const url = await nftApi.tokenURI(0);
      // const imageDataReq = await fetch(url);
      // const imageData = await imageDataReq.json();
      // console.log(imageData);

      return nfts.map(id => ({
        id,
        address: nft,
        img: {
          url: 'https://deepsafe.network/images/verifier.mp4',
          name: 'Verifier',
          des: '',
        },
      }));
    },
    {
      server: false,
      watch: [address],
      lazy: true,
      immediate: true,
    },
  );

  const { data: bonusNfts } = useAsyncData(
    'node-bonus-nft',
    async () => {
      if (!address.value) {
        return [];
      }
      const nft = await mintApi.bonusNftAddress();
      const nftApi = new ERC721Api(network.rpcUrl, nft);
      const nfts = await nftApi.tokensOfOwner(address.value);
      if (nfts.length === 0) {
        return [];
      }
      // const url = await nftApi.tokenURI(0);
      // const imageDataReq = await fetch(url);
      // const imageData = await imageDataReq.json();
      // console.log(imageData);

      return nfts.map(id => ({
        id,
        address: nft,
        img: {
          url: 'https://deepsafe.network/images/bonus.jpeg',
          name: 'Bonus',
          des: '<Bonus> is a transferable NFT asset awarded as a reward to promoters of the <Guardian> NFT. Its theoretical maximum supply is capped at 400 units.',
        },
      }));
    },
    {
      server: false,
      watch: [address],
      lazy: true,
      immediate: true,
    },
  );

  async function approve(
    contract: string,
    { approveContract, amount }: { approveContract: string; amount: bigint },
  ) {
    const erc20Api = new ERC20Api(network.rpcUrl, contract);

    const isApprove = await erc20Api.isApprove({
      contract,
      approvedAddress: approveContract,
      amount,
      address: address.value!,
    });

    if (!isApprove) {
      await erc20Api.approve(new BrowserProvider(walletProvider.value!), {
        contract,
        approvedAddress: approveContract,
        address: address.value!,
        amount: amount,
      });

      await erc20Api.isApprove({
        contract,
        approvedAddress: approveContract,
        amount,
        address: address.value!,
      });
    }

    return true;
  }

  async function buyNode({
    amount,
    payToken,
    refer,
  }: {
    amount: bigint;
    refer: string;
    payToken: string;
  }) {
    await switchNetwork(Number(network.id));
    const provider = mintApi.getContractProvider('ERC20_ABI', payToken);

    const balance = await mintApi.getBalance({
      address: address.value!,
      contractAddress: payToken,
    });
    const decimals = await provider.decimals!();
    const symbol = await provider.symbol!();

    if (balance < amount) {
      throw new Error(
        `The USDT balance is insufficient. e.g: ${formatAmount(
          ethers.formatUnits(balance, decimals),
        )} ${symbol}`,
      );
    }
    await approve(payToken, {
      approveContract: mintApi.contract,
      amount: amount,
    });
    return await mintApi.mint(new BrowserProvider(walletProvider.value!), {
      to: address.value!,
      refer,
    });
  }

  async function buyMedalNFT({
    amount, // num * price
    payToken,
    refer,
    num, // buying amount in nft2
  }: {
    num: number;
    amount: bigint;
    refer: string;
    payToken: string;
  }) {
    await switchNetwork(Number(network.id));
    const provider = mintApi.getContractProvider('ERC20_ABI', payToken);

    const balance = await mintApi.getBalance({
      address: address.value!,
      contractAddress: payToken,
    });
    const decimals = await provider.decimals!();
    const symbol = await provider.symbol!();
    if (balance < amount) {
      throw new Error(
        `The USDT balance is insufficient. e.g: ${formatAmount(
          ethers.formatUnits(balance, decimals),
        )} ${symbol}`,
      );
    }
    await approve(payToken, {
      approveContract: mintApi.contract2,
      amount: amount,
    });
    return await mintApi.mintNFT2(new BrowserProvider(walletProvider.value!), {
      to: address.value!,
      refer,
      amount: num,
    });
  }

  const guardianFetching = computed(() => {
    return status.value === 'pending';
  });

  return {
    guardianFetching,
    guardianNfts,
    verifierNfts,
    bonusNfts,
    buyNode,
    buyMedalNFT,
    api: mintApi,
  };
}
