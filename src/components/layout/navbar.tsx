import { Link } from 'react-router'

export function Navbar() {
  return <header className="navbar"><Link className="brand" to="/"><span className="brand-mark">¢</span><span>Money Testor</span></Link><span className="version">v0.1 / playground</span></header>
}