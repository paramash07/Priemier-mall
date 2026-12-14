
import { ArrowUpRight, MapPin, Store } from 'lucide-react'

export default function StoreCard({ store }) {
  return (
    <article className="store-card">

      {/* Store visual */}
      <div className={`store-art ${store.color || 'blue'}`}>
        {store.image ? (
          <img src={store.image} alt={store.name} loading="lazy" />
        ) : (
          <div className="store-art-placeholder">
            <Store size={34} />
            <span>{store.initials || 'STORE'}</span>
          </div>
        )}

        <small>{store.tag || store.category || 'Mall store'}</small>
      </div>

      {/* Store information */}
      <div className="store-info">

        <div>
          <span className="mini-label">
            {store.category || 'Store'}
          </span>

          <h3>{store.name}</h3>

          <p>
            {store.description || 'More information coming soon.'}
          </p>
        </div>

        <div className="store-bottom">

          <span>
            <MapPin size={14} />
            {store.floor || 'Floor details coming soon'}
          </span>

          <ArrowUpRight size={18} />

        </div>

      </div>
    </article>
  )
}
