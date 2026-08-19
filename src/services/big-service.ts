import Big from 'big.js'
import type { BenchmarkResult } from '../types/money'

export function runBigBenchmark(): BenchmarkResult {
  const start = performance.now()
  const total = new Big('1299.95').plus('48.20').toFixed(2)
  return { library: 'big', label: 'big.js', amount: `€${total}`, operation: 'Addition exacte', duration: `${(performance.now() - start).toFixed(3)} ms`, status: 'measured' }
}