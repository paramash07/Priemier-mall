
import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, Store, UtensilsCrossed } from 'lucide-react'

import { categories, stores } from '../data/mallData'
import StoreCard from '../components/StoreCard'
import SectionHeading from '../components/SectionHeading'

export default function Directory({ diningOnly = false }) {
  const [category, setCategory] = useState(diningOnly ? 'Food & Drink' : 'All')
  const [query, setQuery] = useState('')

  const list = useMemo(() => {
    return stores.filter(s =>
      (!diningOnly || s.category === 'Food & Drink') &&
      (category === 'All' || s.category === category) &&
      (
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.description.toLowerCase().includes(query.toLowerCase())
      )
    )
  }, [category, query, diningOnly])

  return (
    <main className="page-main">

      {/* Page hero */}
      <section className="page-hero compact">
        <div className="container">

          <span className="eyebrow light">
            {diningOnly ? 'TAKE A BREAK' : 'DISCOVER THE MALL'}
          </span>

          <h1>
            {diningOnly
              ? <>Good things are<br />on the menu.</>
              : <>Find your<br />kind of store.</>
            }
          </h1>

          <p>
            {diningOnly
              ? 'Discover the food and drink destinations at Kumbakonam Premier Mall.'
              : 'From everyday essentials to little treats, explore places to shop and discover.'
            }
          </p>

        </div>
      </section>

      {/* Directory */}
      <section className="section container">

        <SectionHeading
          eyebrow={diningOnly ? 'FOOD & DRINK' : 'THE DIRECTORY'}
          title={diningOnly ? 'Explore dining' : 'Explore all stores'}
          text="Explore our directory. Store listings will be updated as official tenant information becomes available."
        />

        {/* Search */}
        <div className="directory-tools">

          <div className="search-box">
            <Search />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by store or keyword..."
              aria-label="Search stores"
            />
          </div>

          <span className="result-count">
            <SlidersHorizontal size={16} />
            {list.length} results
          </span>

        </div>

        {/* Category filters */}
        <div className="filter-row">
          {(diningOnly ? ['All', 'Food & Drink'] : categories).map(c => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={category === c ? 'filter-chip active' : 'filter-chip'}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Store cards */}
        {list.length > 0 ? (

          <div className="store-grid">
            {list.map(s => (
              <StoreCard key={s.id} store={s} />
            ))}
          </div>

        ) : (

          <div className="empty-state">
            <div className="empty-state-icon">
              {diningOnly
                ? <UtensilsCrossed size={32} />
                : <Store size={32} />
              }
            </div>

            <h3>
              {query
                ? 'No matching listings found'
                : diningOnly
                  ? 'Dining directory coming soon'
                  : 'Store directory coming soon'
              }
            </h3>

            <p>
              {query
                ? 'Try another search term or select a different category.'
                : 'We are preparing the official store listings. Please check back soon.'
              }
            </p>

            {query && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setQuery('')}
              >
                Clear search
              </button>
            )}
          </div>

        )}

        <p className="demo-note">
          Official store and restaurant listings will be added after confirmation
          from mall management.
        </p>

      </section>
    </main>
  )
}
