import { formatAmount } from '../../src/lib/formatAmount'

describe('formatAmount', () => {
  it('formats 25.5 as €25.50', () => {
    expect(formatAmount(25.5)).toBe('€25.50')
  })

  it('always shows two decimals', () => {
    expect(formatAmount(7)).toBe('€7.00')
  })

  it('does not add a thousands separator', () => {
    expect(formatAmount(1234.5)).toBe('€1234.50')
  })
})
