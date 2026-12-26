import { delay, MonoTypeOperatorFunction } from 'rxjs';

export const MOCK_DELAY_MS = 1500;

export function mockDelay<T>(): MonoTypeOperatorFunction<T> {
  return delay(MOCK_DELAY_MS);
}
