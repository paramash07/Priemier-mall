import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  CalendarDays,
  Clapperboard,
  ShoppingBag,
  Sparkles,
  Tag,
  Utensils
} from 'lucide-react'

import { confirmedEvents, confirmedOffers } from '../data/mallData'
import { mall } from '../config/mall'
import SectionHeading from '../components/SectionHeading'
import './Offers.css'

const discoveryLinks = [
  {
    title: 'Stores',
    description: 'Browse fashion, electronics and lifestyle brands.',
    to: '/stores',
    icon: ShoppingBag
  },
  {
    title: 'Dining',
    description: 'Explore restaurants, quick bites and sweet treats.',
    to: '/dining',
    icon: Utensils
  },
  {
    title: 'Experiences',
    description: 'Discover Vetri E-Square cinema and entertainment.',
    to: '/experiences',
    icon: Clapperboard
  },
  {
    title: 'Mall Services',
    description: 'Check parking, visitor support and quick links.',
    to: '/mall-services',
    icon: Sparkles
  }
]

export default function Offers() {
  const reduceMotion = useReducedMotion()

  return (
    <main className="offers-page">
      {/* HERO SECTION */}
      <section className="offers-hero" aria-labelledby="offers-title">
        <div className="container offers-hero-grid">
          <motion.div
            className="offers-hero-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, ease: 'easeOut' }}
          >
            <span className="eyebrow offers-eyebrow">Offers &amp; Events</span>
            <h1 id="offers-title">Offers &amp; Events</h1>
            <p className="offers-hero-lead">
              Discover the latest shopping experiences, special promotions and exciting
              happenings at Kumbakonam Premier Mall.
            </p>
            <div className="offers-hero-actions">
              <Link className="btn offers-btn-gold" to="/stores">
                Explore Stores <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link className="btn btn-glass" to="/visitor-guide">
                Plan Your Visit
              </Link>
            </div>
          </motion.div>

          <aside className="offers-hero-panel" aria-label="Mall announcements">
            <div className="offers-panel-header">
              <img
                src={mall.logo}
                alt={`${mall.name} emblem`}
                width="44"
                height="44"
              />
              <div>
                <span>{mall.name}</span>
                <b>Seasonal Updates &amp; Events</b>
              </div>
            </div>
            <p className="offers-panel-note">
              Confirmed promotions and event schedules are published here once approved
              by mall management.
            </p>
          </aside>
        </div>
      </section>

      {/* LATEST OFFERS SECTION */}
      <section className="section container" aria-labelledby="latest-offers-heading">
        <SectionHeading
          eyebrow="Promotions"
          title="Latest Offers"
        />

        {confirmedOffers.length > 0 ? (
          <div className="offers-grid" id="latest-offers-heading">
            {confirmedOffers.map(offer => (
              <article className="offers-card" key={offer.id || offer.title}>
                <div className="offers-card-top">
                  <span className="offers-icon-badge" aria-hidden="true">
                    <Tag size={19} />
                  </span>
                  {offer.store && <span className="offers-tag">{offer.store}</span>}
                </div>
                <h3>{offer.title}</h3>
                <p>{offer.detail}</p>
                {offer.validUntil && (
                  <small className="offers-meta">{offer.validUntil}</small>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="offers-empty-card" id="latest-offers-heading">
            <div className="offers-empty-icon" aria-hidden="true">
              <Tag size={24} />
            </div>
            <div className="offers-empty-copy">
              <h3>Something exciting is coming!</h3>
              <p>
                We&apos;re preparing our latest offers. Check back soon for updates from our stores.
              </p>
            </div>
            <Link className="btn btn-primary" to="/stores">
              Browse Stores <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>

      {/* WHAT'S HAPPENING SECTION */}
      <section className="section soft-section" aria-labelledby="whats-happening-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Events & Gatherings"
            title="What's Happening"
          />

          {confirmedEvents.length > 0 ? (
            <div className="offers-grid" id="whats-happening-heading">
              {confirmedEvents.map(event => (
                <article className="offers-card" key={event.id || event.title}>
                  <div className="offers-card-top">
                    <span className="offers-icon-badge" aria-hidden="true">
                      <CalendarDays size={19} />
                    </span>
                    {event.date && <span className="offers-tag">{event.date}</span>}
                  </div>
                  <h3>{event.title}</h3>
                  <p>{event.detail}</p>
                  {event.location && (
                    <small className="offers-meta">{event.location}</small>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="offers-empty-card offers-empty-events" id="whats-happening-heading">
              <div className="offers-empty-icon" aria-hidden="true">
                <CalendarDays size={24} />
              </div>
              <div className="offers-empty-copy">
                <h3>Events &amp; seasonal highlights</h3>
                <p>
                  Stay tuned for upcoming events and experiences at Kumbakonam Premier Mall.
                </p>
              </div>
              <Link className="text-link" to="/experiences">
                Explore Experiences <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* DISCOVERY LINKS */}
      <section className="section container" aria-labelledby="offers-discover-heading">
        <SectionHeading
          eyebrow="Explore the Mall"
          title="More to discover while you're here."
        />

        <nav className="offers-discover-grid" id="offers-discover-heading" aria-label="Explore mall sections">
          {discoveryLinks.map(item => {
            const Icon = item.icon
            return (
              <Link className="offers-discover-card" key={item.to} to={item.to}>
                <div className="offers-discover-top">
                  <span className="offers-icon-badge" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Link>
            )
          })}
        </nav>
      </section>
    </main>
  )
}
