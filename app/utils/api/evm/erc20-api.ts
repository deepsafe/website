import { BaseEvmApi } from './baseEvmApi';

export class ERC20Api extends BaseEvmApi {
  constructor(rpc: string, _contract: string) {
    super(rpc);
    this.contract = _contract;
  }

  readonly contract!: string;

  get contractProvider() {
    return this.getContractProvider('ERC20_ABI', this.contract);
  }

  decimals() {
    return this.contractProvider.decimals!();
  }

  symbol() {
    return this.contractProvider.symbol!();
  }
}
