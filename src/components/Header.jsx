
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
  ['Visitor Guide', '/visitor-guide'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [logoFailed, setLogoFailed] = useState(false)
  const toggleRef = useRef(null)

  const closeMenu = () => setOpen(false)

  function handleMenuKeyDown(event) {
    if (event.key === 'Escape' && open) {
      closeMenu()
      toggleRef.current?.focus()
    }
  }

  return (
    <header className="site-header">

      <div className="topline">
        <span>SHOP · DINE · DISCOVER · ENJOY</span>

        <a href={mall.mapUrl} target="_blank" rel="noreferrer">
          Find us in Kumbakonam <ArrowUpRight size={13} />
        </a>
      </div>

      <div className="nav-wrap container" onKeyDown={handleMenuKeyDown}>

        <Link
          to="/"
          className="brand"
          onClick={closeMenu}
          aria-label={`${mall.name} home`}
        >
          {logoFailed ? (
            <span className="brand-fallback">
              <b>PREMIER</b>
              <small>KUMBAKONAM MALL</small>
            </span>
          ) : (
            <img
              className="brand-logo"
              src={mall.logo}
              alt={mall.name}
              width="817"
              height="826"
              onError={() => setLogoFailed(true)}
            />
          )}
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
          {open ? <X size={25} /> : <Menu size={25} />}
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

          <Link
            to="/contact"
            className="nav-cta"
            onClick={closeMenu}
          >
            Plan Your Visit <ArrowUpRight size={16} />
          </Link>
        </nav>

      </div>
    </header>
  )
}
