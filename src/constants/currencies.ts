import type { CurrencyOption } from '../types/money'

export const currencies: CurrencyOption[] = [
  { code: 'EUR', name: 'Euro', symbol: '€', exponent: 2 },
  { code: 'USD', name: 'US Dollar', symbol: '$', exponent: 2 },
  { code: 'GBP', name: 'British Pound', symbol: '£', exponent: 2 },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', exponent: 0 },
]