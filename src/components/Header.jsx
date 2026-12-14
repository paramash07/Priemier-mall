
import { useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { mall } from '../config/mall'

const links = [
  ['Home', '/'],
  ['Stores', '/stores'],
  ['Dining', '/dining'],
  ['Experiences', '/experiences'],
  ['Offers', '/offers'],
  ['Contact', '/contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [logoFailed, setLogoFailed] = useState(false)
  const toggleRef = useRef(null)

  function closeMenu() {
    if (open) toggleRef.current?.focus()
    setOpen(false)
  }

  function handleMenuKeyDown(event) {
    if (event.key === 'Escape' && open) {
      closeMenu()
    }
  }

  return (
    <header className="site-header">
      <div className="nav-wrap container" onKeyDown={handleMenuKeyDown}>

        <Link
          to="/"
          className="brand"
          onClick={closeMenu}
          aria-label="Premier Mall Kumbakonam home"
        >
          {!logoFailed && (
            <img
              className="brand-logo"
              src={mall.logo}
              alt={mall.name}
              width="817"
              height="826"
              onError={() => setLogoFailed(true)}
            />
          )}
          <span className="brand-wordmark" aria-hidden="true">
            <b>Premier Mall</b>
            <small>Kumbakonam</small>
          </span>
        </Link>

        <button
          ref={toggleRef}
          className="mobile-toggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(current => !current)}
        >
          {open ? <X size={25} aria-hidden="true" /> : <Menu size={25} aria-hidden="true" />}
        </button>

        <nav
          id="primary-navigation"
          className={open ? 'nav-links open' : 'nav-links'}
          aria-label="Main navigation"
        >
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={closeMenu}
            >
              {label}
            </NavLink>
          ))}

          <div className="mobile-visitor-links">
            <NavLink to="/mall-map" onClick={closeMenu}>Mall map</NavLink>
            <NavLink to="/mall-services" onClick={closeMenu}>Services</NavLink>
            <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          </div>

          <NavLink
            to="/visitor-guide"
            className="nav-cta"
            onClick={closeMenu}
          >
            Plan Your Visit <ArrowUpRight size={16} aria-hidden="true" />
          </NavLink>
        </nav>

      </div>
    </header>
  )
}
