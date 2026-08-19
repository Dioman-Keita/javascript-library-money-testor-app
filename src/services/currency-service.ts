import currency from 'currency.js'
import type { BenchmarkResult } from '../types/money'

export function runCurrencyBenchmark(): BenchmarkResult {
  const start = performance.now()
  const total = currency(1299.95).add(48.2).format()
  return { library: 'currency', label: 'currency.js', amount: total, operation: 'Addition monétaire', duration: `${(performance.now() - start).toFixed(3)} ms`, status: 'measured' }
}