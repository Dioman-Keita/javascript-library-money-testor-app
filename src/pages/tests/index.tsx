import { Link, useParams } from 'react-router'
import { Card } from '../../components/ui/card'

export function TestPage() {
  const { library } = useParams()
  return <main className="page"><p className="eyebrow">Test isolé</p><h1>{library ?? 'Bibliothèque'}</h1><Card className="empty-state"><span className="empty-mark">◎</span><h2>Module prêt à accueillir vos scénarios</h2><p>Cette page est séparée pour garder chaque intégration indépendante.</p><Link className="text-link" to="/">Retour à la comparaison →</Link></Card></main>
}