import { Link } from 'react-router'

export function NotFoundPage() { return <main className="page empty-state"><p className="eyebrow">Erreur 404</p><h1>Page introuvable</h1><Link className="text-link" to="/">Retour à l’accueil →</Link></main> }