
import { MapPin } from 'lucide-react'
import { pendingFloor } from '../data/mallData'

export default function StoreCard({ store, showCategory = true, id }) {
  const floor = store.floor && store.floor !== pendingFloor
    ? store.floor
    : 'Floor details to be confirmed'

  return (
    <article id={id} tabIndex={id ? -1 : undefined} className="store-card">
      <div className="store-art">
        {store.image ? (
          <img src={store.image} alt={`${store.name} logo`} loading="lazy" decoding="async" />
        ) : (
          <span className="store-art-placeholder" aria-hidden="true">
            {store.name}
          </span>
        )}
      </div>

      <div className="store-info">
        <div>
          {showCategory && <span className="mini-label">{store.category}</span>}
          <h3>{store.name}</h3>
          {store.description && <p>{store.description}</p>}
        </div>

        <div className="store-bottom">
          <MapPin size={14} aria-hidden="true" />
          <span>{floor}</span>
        </div>
      </div>
    </article>
  )
}
