export type LibraryId = 'big' | 'currency' | 'dinero' | 'intl'

export type BenchmarkResult = {
  library: LibraryId
  label: string
  amount: string
  operation: string
  duration: string
  status: 'ready' | 'measured'
}

export type CurrencyOption = {
  code: string
  name: string
  symbol: string
  exponent: number
}