import type { BenchmarkResult } from '../types/money'

export function runIntlBenchmark(): BenchmarkResult {
  const start = performance.now()
  const amount = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(1348.15)
  return { library: 'intl', label: 'Intl.NumberFormat', amount, operation: 'Formatage localisé', duration: `${(performance.now() - start).toFixed(3)} ms`, status: 'measured' }
}