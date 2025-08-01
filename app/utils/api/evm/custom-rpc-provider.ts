import type { JsonRpcError, JsonRpcPayload } from 'ethers';
import { JsonRpcProvider } from 'ethers';
import errorStr from './rpc-error-code.json';

export class CustomRpcProvider extends JsonRpcProvider {
  errorHandling(error: any) {
    if (error instanceof Error) {
      let message = error.message;

      try {
        const errs = error.message
          ?.split?.('info=')?.[1]
          ?.split?.(', code=')?.[0];
        const messageStr = JSON.parse(errs ?? '{}')?.error?.message;

        if (messageStr) {
          message = messageStr;
        } else {
          const m = error.message?.split?.('(')?.[0];
          message = m || message;
        }
      } catch (err) {
        const errs = error.message?.split?.('(');
        message = errs?.[0] ?? error.message;
      }
      throw new Error(message);
    } else if ('message' in error) {
      if (error.message.includes('user rejected')) {
        throw new Error('User rejected the request');
      } else if (error.message === 'withdraw_paused') {
        throw new Error('Withdraw is temporarily suspended at the moment.');
      } else if (
        error.message.includes(
          'insufficient funds for intrinsic transaction cost',
        )
        || error.message === 'insufficient_balance'
      ) {
        throw new Error('Insufficient balance');
      } else if (
        error?.data?.message?.includes('gas required exceeds allowance')
      ) {
        throw new Error('Insufficient balance');
      } else if (
        error.message.includes('missing revert data in call exception')
      ) {
        throw new Error('JsonRpc error, please try again later');
      } else {
        throw new Error(error.message);
      }
    } else {
      throw new TypeError(
        (
          (error as any)?.data?.message
          ?? (error as any).message
          ?? error
          ?? ''
        ).toString(),
      );
    }
  }

  override getRpcError(payload: JsonRpcPayload, _error: JsonRpcError): Error {
    try {
      const message = _error.error?.message;
      if (payload.method === 'eth_estimateGas' && message) {
        const regex = /msg:\s*Some\(\\+"(.+?)\\+"\)/;
        const match = message.match(regex);

        if (match) {
          const errorCode = match[1]; // 第一个捕获组为错误码
          const errorMsg = errorStr[errorCode as keyof typeof errorStr];
          if (errorMsg) {
            throw new Error(errorMsg);
          } else if (errorCode) {
            throw new Error(errorCode);
          }
        }
      }

      throw super.getRpcError(payload, _error);
    } catch (err) {
      console.log(err);
      throw this.errorHandling(err);
    }
  }
}
