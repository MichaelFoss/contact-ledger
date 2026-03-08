import { describe, expect, it } from 'vitest';
import { formatBalance } from './formatBalance';

describe('formatBalance', () => {
  it('formats positive and negative balances to two decimals', () => {
    expect(formatBalance(12.3)).toBe('12.30');
    expect(formatBalance(-45.678)).toBe('-45.68');
  });

  it('normalizes negative zero to 0.00', () => {
    expect(formatBalance(-0)).toBe('0.00');
  });
});
