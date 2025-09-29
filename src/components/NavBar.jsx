import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="brand">
          <img src="/img/logo.jpg" alt="logo" style={{ width: 28, height: 28 }} />
          <span>Pizzería Mamma Mía</span>
        </Link>
        <div className="menu">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? 'badge' : undefined)}
          >
            Inicio
          </NavLink>
        </div>
      </div>
    </nav>
  )
}