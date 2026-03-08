export function formatBalance(balance: number): string {
  if (Object.is(balance, -0)) {
    return '0.00';
  }

  return balance.toFixed(2);
}
