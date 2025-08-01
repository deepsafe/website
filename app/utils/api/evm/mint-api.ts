import type { BrowserProvider } from 'ethers';
import { BaseEvmApi } from './baseEvmApi';
import { CONTRACTS, TESTNET_CONTRACTS } from './constants';

export class MintApi extends BaseEvmApi {
  constructor(rpc: string, isTestnet = false) {
    super(rpc);
    this.contract = isTestnet ? TESTNET_CONTRACTS.mint : CONTRACTS.mint;
    this.contract2 = isTestnet ? TESTNET_CONTRACTS.mint2 : CONTRACTS.mint2;
  }

  contract = CONTRACTS.mint;
  contract2 = CONTRACTS.mint2;

  get contractProvider() {
    return this.getContractProvider('Mint_ABI', this.contract);
  }

  get contractProviderMint2() {
    return this.getContractProvider('Mint_ABI', this.contract2);
  }

  mintNftPrice(): Promise<string> {
    return this.contractProvider.priceNFT1!();
  }

  mintNft2Price(): Promise<string> {
    return this.contractProviderMint2.price!();
  }

  async payUsdtAddress(): Promise<string> {
    return await this.contractProvider.usdt!();
  }

  nft1TotalSupply() {
    return this.contractProvider.nft1Minted!();
  }

  nft2TotalSupply() {
    return this.contractProviderMint2.nft2Minted!();
  }

  nft1SupplyCeiling() {
    return this.contractProvider.nft1SupplyCeiling!();
  }

  nft2SupplyCeiling() {
    return this.contractProviderMint2.supplyCeiling!();
  }

  guardianNftAddress() {
    return this.contractProvider.nft1!();
  }

  verifierNftAddress() {
    return this.contractProvider.nft2!();
  }

  bonusNftAddress() {
    return this.contractProvider.nft3!();
  }

  async mint(
    provider: BrowserProvider,
    param: {
      to: string;
      refer: string; // inviter
    },
  ) {
    const data = await this.contractProvider
      .getFunction('mintNFT1')
      .populateTransaction(param.to, param.refer);

    const signer = await provider.getSigner();
    const res = await signer.sendTransaction(data);
    // const transactionReceipt = await this.checkTransaction(res.hash);
    return res;
  }

  async mintNFT2(
    provider: BrowserProvider,
    param: {
      to: string;
      refer: string; // inviter
      amount: number; // buying amount of nft2
    },
  ) {
    const data = await this.contractProviderMint2
      .getFunction('mint')
      .populateTransaction(param.to, param.refer, param.amount);
    const signer = await provider.getSigner();
    const res = await signer.sendTransaction(data);
    // const transactionReceipt = await this.checkTransaction(res.hash);
    return res;
  }
}
