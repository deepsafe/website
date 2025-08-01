import { BaseEvmApi } from './baseEvmApi';

export class ERC721Api extends BaseEvmApi {
  constructor(rpc: string, _contract: string) {
    super(rpc);
    this.contract = _contract;
  }

  readonly contract!: string;

  get contractProvider() {
    return this.getContractProvider('ERC721_ABI', this.contract);
  }

  uri() {
    return this.contractProvider.uri!();
  }

  tokenURI(id: number) {
    return this.contractProvider.tokenURI!(id);
  }

  balanceOf(address: string) {
    return this.getBalance({ address, contractAddress: this.contract });
  }

  tokensOfOwner(address: string): Promise<string[]> {
    return this.contractProvider.tokensOfOwner!(address);
  }
}
