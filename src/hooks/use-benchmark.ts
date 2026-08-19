import { useState } from 'react'
import type { BenchmarkResult } from '../types/money'

export function useBenchmark(run: () => BenchmarkResult) {
  const [result, setResult] = useState<BenchmarkResult | null>(null)
  const measure = () => setResult(run())
  return { result, measure }
}