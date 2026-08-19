import type { BenchmarkResult } from '../../types/money'

export function ComparisonTable({ results }: { results: BenchmarkResult[] }) {
  return <div className="table-wrap"><table><thead><tr><th>Bibliothèque</th><th>Résultat</th><th>Opération</th><th>Temps</th><th>État</th></tr></thead><tbody>{results.map((result) => <tr key={result.library}><td><strong>{result.label}</strong></td><td className="amount">{result.amount}</td><td>{result.operation}</td><td className="mono">{result.duration}</td><td><span className="status"><span className="live-dot" /> {result.status === 'measured' ? 'Mesuré' : 'Prêt'}</span></td></tr>)}</tbody></table></div>
}