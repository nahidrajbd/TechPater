import { Outlet, Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link className="logo" to="/">
          Tech<span>Pater</span>
        </Link>
        <nav className="nav">
          <Link className="nav-link" to="/">Home</Link>
          <Link className="nav-link" to="/about/">About</Link>
          <Link className="nav-link" to="/services/">Services</Link>
          <Link className="nav-link" to="/blog/">Blog</Link>
          <Link className="btn btn-primary" to="/contact/">Book Free Consultation</Link>
        </nav>
      </div>
    </header>
  )
}
