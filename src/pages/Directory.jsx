
import { useRef, useState } from 'react'
import { ArrowDown, Search, X } from 'lucide-react'

import { categories, diningStores, retailStores } from '../data/mallData'
import StoreCard from '../components/StoreCard'

function normalizeSearch(value) {
  return value.toLowerCase().replace(/[’'.!]/g, '').trim()
}

export default function Directory({ diningOnly = false }) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const searchRef = useRef(null)

  const tenants = diningOnly ? diningStores : retailStores
  const search = normalizeSearch(query)
  const hasFilters = Boolean(query) || category !== 'All'
  const list = tenants.filter(store =>
    (category === 'All' || store.category === category) &&
    [store.name, store.category, store.floor, store.description].some(value =>
      normalizeSearch(value ?? '').includes(search)
    )
  )

  function clearSearch() {
    setQuery('')
    searchRef.current?.focus()
  }

  function resetResults() {
    setCategory('All')
    clearSearch()
  }

  return (
    <main className={`page-main directory-page${diningOnly ? ' dining-directory' : ''}`}>

      <section className="page-hero compact directory-hero">
        <div className="container directory-hero-grid">
          <div className="directory-hero-copy">
            <span className="eyebrow light">
              {diningOnly ? 'DINING' : 'STORES'}
            </span>

            <h1>
              {diningOnly
                ? 'Good things are on the menu.'
                : 'Find your kind of store.'
              }
            </h1>

            <p>
              {diningOnly
                ? 'Discover the food and drink destinations at Kumbakonam Premier Mall.'
                : 'From everyday essentials to little treats, explore places to shop and discover.'
              }
            </p>

            <div className="directory-hero-actions">
              <a className={`btn ${diningOnly ? 'btn-white' : 'btn-primary'}`} href="#directory-heading">
                {diningOnly ? 'Find dining' : 'Find a store'} <ArrowDown size={16} aria-hidden="true" />
              </a>
              <span className="directory-hero-count">
                {tenants.length} {diningOnly ? 'dining listings' : 'confirmed stores'}
              </span>
            </div>
          </div>

          <figure className="directory-hero-visual">
            <img
              src={diningOnly ? '/assets/directory/dining-hero.webp' : '/assets/directory/stores-hero.webp'}
              alt={
                diningOnly
                  ? 'Illustrative contemporary restaurant dining interior'
                  : 'Illustrative fashion and lifestyle retail boutique interior'
              }
              fetchpriority="high"
            />
            <figcaption>Illustrative image</figcaption>
          </figure>
        </div>
      </section>

      <section className="section container directory-content" aria-labelledby="directory-heading">
        <h2 id="directory-heading" tabIndex={-1}>{diningOnly ? 'Explore dining' : 'Explore stores'}</h2>

        <div className="directory-tools">
          <div className="search-box directory-search" role="search" aria-label={diningOnly ? 'Dining directory' : 'Store directory'}>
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
              placeholder={diningOnly ? 'Search dining brands' : 'Search brands or categories'}
              aria-label={diningOnly ? 'Search dining' : 'Search stores'}
            />
            {query && (
              <button type="button" onClick={clearSearch} aria-label="Clear search">
                <X size={16} aria-hidden="true" />
                Clear
              </button>
            )}
          </div>

          {!diningOnly && (
            <div className="filter-row" role="group" aria-label="Store categories">
              {categories.map(item => (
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
          )}
        </div>

        <p className="result-count" role="status" aria-atomic="true">
          {list.length} {list.length === 1 ? 'result' : 'results'}
        </p>

        {list.length > 0 ? (
          <div className="store-grid">
            {list.map(store => (
              <StoreCard key={store.id} id={`store-${store.id}`} store={store} showCategory={!diningOnly} />
            ))}
          </div>
        ) : (
          <div className="empty-state directory-empty">
            <div className="empty-state-icon">
              <Search size={24} aria-hidden="true" />
            </div>

            <h3>
              {tenants.length > 0
                ? diningOnly ? 'No dining brands found' : 'No stores found'
                : diningOnly ? 'Dining directory coming soon' : 'Store directory coming soon'
              }
            </h3>

            <p>
              {tenants.length > 0
                ? diningOnly
                  ? 'Try another search term.'
                  : 'Try another search term or select a different category.'
                : 'Check back for confirmed listings.'
              }
            </p>

            {hasFilters && (
              <button type="button" className="btn btn-primary" onClick={resetResults}>
                {diningOnly ? 'Show all dining' : 'Show all stores'}
              </button>
            )}
          </div>
        )}

      </section>
    </main>
  )
}
