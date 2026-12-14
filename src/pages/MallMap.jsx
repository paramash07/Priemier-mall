import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  Compass,
  Layers,
  Map,
  MapPin,
  Search,
  ShoppingBag,
  Utensils,
  X
} from 'lucide-react'

import { categories, foodCategory, pendingFloor, stores } from '../data/mallData'
import { mall } from '../config/mall'
import SectionHeading from '../components/SectionHeading'
import './MallMap.css'

const filterCategories = [...categories, foodCategory]

function normalizeSearch(value) {
  return value.toLowerCase().replace(/[’'.!]/g, '').trim()
}

export default function MallMap() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const searchRef = useRef(null)
  const reduceMotion = useReducedMotion()

  const search = normalizeSearch(query)
  const hasFilters = Boolean(query) || category !== 'All'

  const filteredStores = stores.filter(store =>
    (category === 'All' || store.category === category) &&
    [store.name, store.category, store.floor].some(value =>
      normalizeSearch(value ?? '').includes(search)
    )
  )

  function clearSearch() {
    setQuery('')
    searchRef.current?.focus()
  }

  function resetFinder() {
    setCategory('All')
    clearSearch()
  }

  return (
    <main className="mall-map-page">
      {/* HERO SECTION */}
      <section className="mm-hero" aria-labelledby="mm-title">
        <div className="container mm-hero-grid">
          <motion.div
            className="mm-hero-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, ease: 'easeOut' }}
          >
            <span className="eyebrow mm-eyebrow">Mall Map</span>
            <h1 id="mm-title">Explore the Mall</h1>
            <p className="mm-hero-lead">
              Find your favourite stores, discover dining options and plan your visit to
              Kumbakonam Premier Mall.
            </p>
            <div className="mm-hero-actions">
              <a className="btn mm-btn-gold" href="#store-finder">
                Search Store Finder <ArrowDown size={17} aria-hidden="true" />
              </a>
              <Link className="btn btn-glass" to="/visitor-guide">
                Visitor Guide <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          <aside className="mm-hero-panel" aria-label="Directory summary">
            <div className="mm-panel-header">
              <img
                src={mall.logo}
                alt={`${mall.name} emblem`}
                width="44"
                height="44"
              />
              <div>
                <span>{mall.name}</span>
                <b>{stores.length} Confirmed Directory Listings</b>
              </div>
            </div>
            <p className="mm-panel-note">
              Search confirmed retail and dining brands below. Confirmed floor details
              are shown where available.
            </p>
          </aside>
        </div>
      </section>

      {/* FLOOR SELECTOR & OFFICIAL FLOOR PLAN PLACEHOLDER */}
      <section className="section soft-section" aria-labelledby="mm-floor-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Floor Directory"
            title="Official Mall Map"
          />

          <div className="mm-floor-shell" id="mm-floor-heading">
            <div className="mm-floor-bar">
              <div className="mm-floor-tabs" role="region" aria-label="Floor selector">
                <span className="mm-floor-pill mm-floor-pill-active">
                  <Layers size={15} aria-hidden="true" />
                  All Directory Listings
                </span>
                <span className="mm-floor-pill mm-floor-pill-pending">
                  Floor plans awaiting management approval
                </span>
              </div>
            </div>

            <div className="mm-map-placeholder">
              <div className="mm-map-icon" aria-hidden="true">
                <Map size={28} />
              </div>
              <h3>Official floor plan coming soon</h3>
              <p>
                We&apos;re preparing the approved mall directory map. Please check back soon.
              </p>
              <div className="mm-map-links">
                <Link className="text-link" to="/stores">
                  Browse Stores <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <Link className="text-link" to="/dining">
                  Browse Dining <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <Link className="text-link" to="/visitor-guide">
                  Visitor Guide <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORE FINDER */}
      <section
        className="section container"
        id="store-finder"
        aria-labelledby="mm-finder-heading"
      >
        <SectionHeading
          eyebrow="Store Finder"
          title="Search stores & dining."
          text="Filter by category or search by brand name. Confirmed floor details appear where available."
        />

        <div className="mm-finder-tools" id="mm-finder-heading">
          <div className="search-box mm-search" role="search" aria-label="Mall map store finder">
            <Search aria-hidden="true" />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              onKeyDown={event => {
                if (event.key === 'Escape' && query) {
                  event.preventDefault()
                  clearSearch()
                }
              }}
              placeholder="Search stores or dining brands"
              aria-label="Search mall map directory"
            />
            {query && (
              <button type="button" onClick={clearSearch} aria-label="Clear search">
                <X size={16} aria-hidden="true" />
                Clear
              </button>
            )}
          </div>

          <div className="filter-row" role="group" aria-label="Mall map categories">
            {filterCategories.map(item => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className="filter-chip"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <p className="result-count" role="status" aria-atomic="true">
          {filteredStores.length} {filteredStores.length === 1 ? 'result' : 'results'}
        </p>

        {filteredStores.length > 0 ? (
          <div className="mm-finder-grid">
            {filteredStores.map(store => {
              const hasConfirmedFloor = store.floor && store.floor !== pendingFloor
              const floorLabel = hasConfirmedFloor ? store.floor : 'Floor details coming soon'
              const destination = store.category === foodCategory ? '/dining' : '/stores'

              return (
                <article className="mm-finder-card" key={store.id}>
                  <div className="mm-finder-top">
                    <span className="mm-category-tag">{store.category}</span>
                    <Link to={destination} className="mm-card-link" aria-label={`View ${store.name} in ${store.category === foodCategory ? 'Dining' : 'Stores'}`}>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  </div>

                  <h3>{store.name}</h3>

                  <div className={`mm-floor-row ${hasConfirmedFloor ? 'confirmed' : 'pending'}`}>
                    <MapPin size={14} aria-hidden="true" />
                    <span>{floorLabel}</span>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="empty-state mm-empty">
            <div className="empty-state-icon">
              <Search size={24} aria-hidden="true" />
            </div>
            <h3>No matching stores or dining found</h3>
            <p>Try another brand name or select a different category.</p>
            {hasFilters && (
              <button type="button" className="btn btn-primary" onClick={resetFinder}>
                Show all listings
              </button>
            )}
          </div>
        )}
      </section>

      {/* STORE DISCOVERY */}
      <section className="section soft-section" aria-labelledby="mm-discover-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Continue Exploring"
            title="Browse full directories & visitor info."
          />

          <div className="mm-discover-grid" id="mm-discover-heading">
            <Link className="mm-discover-card" to="/stores">
              <span className="mm-discover-icon" aria-hidden="true">
                <ShoppingBag size={20} />
              </span>
              <div>
                <h3>Stores Directory</h3>
                <p>View all confirmed retail brands and logos.</p>
              </div>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>

            <Link className="mm-discover-card" to="/dining">
              <span className="mm-discover-icon" aria-hidden="true">
                <Utensils size={20} />
              </span>
              <div>
                <h3>Dining Directory</h3>
                <p>Explore food and drink destinations.</p>
              </div>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>

            <Link className="mm-discover-card" to="/visitor-guide">
              <span className="mm-discover-icon" aria-hidden="true">
                <Compass size={20} />
              </span>
              <div>
                <h3>Visitor Guide</h3>
                <p>Directions, parking, hours and mall contacts.</p>
              </div>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
