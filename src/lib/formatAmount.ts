/**
 * Formats an amount of money in euros, following the CalcApp convention:
 * symbol first, dot as decimal separator, always two decimals — e.g. €25.50.
 */
export function formatAmount(amount: number): string {
  return `€${amount.toFixed(2)}`
}
