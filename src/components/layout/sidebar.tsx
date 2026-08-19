import { NavLink } from 'react-router'

const links = [{ to: '/', label: 'Vue d’ensemble', icon: '⌂' }, { to: '/tests/big', label: 'big.js', icon: 'B' }, { to: '/tests/currency', label: 'currency.js', icon: '$' }, { to: '/tests/dinero', label: 'Dinero.js', icon: 'D' }, { to: '/tests/intl', label: 'Intl.NumberFormat', icon: '文' }]

export function Sidebar() {
  return <aside className="sidebar"><p className="eyebrow">Bibliothèques</p><nav>{links.map((link) => <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}><span className="nav-icon">{link.icon}</span>{link.label}</NavLink>)}</nav><div className="sidebar-note"><span className="live-dot" /> Prêt à mesurer</div></aside>
}