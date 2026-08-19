import { useState } from 'react'
import { currencies } from '../../constants/currencies'
import { ComparisonTable } from '../../components/shared/comparison-table'
import { Button } from '../../components/ui/button'
import { Card } from '../../components/ui/card'
import { Input } from '../../components/ui/input'
import { runBigBenchmark } from '../../services/big-service'
import { runCurrencyBenchmark } from '../../services/currency-service'
import { runDineroBenchmark } from '../../services/dinero-service'
import { runIntlBenchmark } from '../../services/intl-service'
import type { BenchmarkResult } from '../../types/money'

export function HomePage() {
  const [amount, setAmount] = useState('1299.95')
  const [results, setResults] = useState<BenchmarkResult[]>([runBigBenchmark(), runCurrencyBenchmark(), runDineroBenchmark(), runIntlBenchmark()])
  const measureAll = () => { void amount; setResults([runBigBenchmark(), runCurrencyBenchmark(), runDineroBenchmark(), runIntlBenchmark()]) }
  return <main className="page"><div className="page-heading"><div><p className="eyebrow">Laboratoire de précision</p><h1>Comparer les bibliothèques monétaires</h1><p className="lede">Mesurez la précision, la performance et le formatage dans un même espace.</p></div><Button onClick={measureAll}>▶ Lancer la mesure</Button></div><div className="metric-grid"><Card><span className="metric-label">Bibliothèques actives</span><strong className="metric-value">04</strong><span className="metric-detail">Toutes prêtes</span></Card><Card><span className="metric-label">Devise de référence</span><strong className="metric-value">EUR</strong><span className="metric-detail">Euro · 2 décimales</span></Card><Card><span className="metric-label">Dernière mesure</span><strong className="metric-value">Maintenant</strong><span className="metric-detail">Exécution locale</span></Card></div><Card className="control-card"><div><p className="eyebrow">Scénario de test</p><h2>Addition de montants</h2></div><div className="controls"><label>Montant de départ<Input value={amount} onChange={(event) => setAmount(event.target.value)} inputMode="decimal" /></label><label>Devise<select defaultValue="EUR">{currencies.map((currency) => <option key={currency.code}>{currency.code} · {currency.name}</option>)}</select></label></div></Card><div className="section-heading"><div><p className="eyebrow">Résultats</p><h2>Comparaison en direct</h2></div><span className="run-count">4 mesures</span></div><ComparisonTable results={results} /></main>
}