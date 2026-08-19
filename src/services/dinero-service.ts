import { add, dinero, EUR, toDecimal, toSnapshot } from 'dinero.js'
import type { BenchmarkResult } from '../types/money'

export function runDineroBenchmark(): BenchmarkResult {
  const start = performance.now()
  const total = add(dinero({ amount: 129995, currency: EUR }), dinero({ amount: 4820, currency: EUR }))
  const snapshot = toSnapshot(total)
  return { library: 'dinero', label: 'Dinero.js', amount: `€${toDecimal(total)}`, operation: `Addition immuable (${snapshot.amount} centimes)`, duration: `${(performance.now() - start).toFixed(3)} ms`, status: 'measured' }
}