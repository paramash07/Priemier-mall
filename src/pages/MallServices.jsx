import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Compass,
  MapPin,
  Phone,
  ShoppingBag,
  Sparkles,
  Ticket,
  Utensils
} from 'lucide-react'

import { getCinemaBooking, mall } from '../config/mall'
import { mallServices } from '../data/servicesData'
import SectionHeading from '../components/SectionHeading'
import './MallServices.css'

const quickLinks = [
  { label: 'Explore Stores', to: '/stores', icon: ShoppingBag, external: false },
  { label: 'Discover Dining', to: '/dining', icon: Utensils, external: false },
  { label: 'Entertainment', to: '/experiences', icon: Sparkles, external: false },
  { label: 'Plan Your Visit', to: '/visitor-guide', icon: Compass, external: false },
  { label: 'Get Directions', href: mall.mapUrl, icon: MapPin, external: true },
  { label: 'Contact the Mall', to: '/contact', icon: Phone, external: false }
]

export default function MallServices() {
  const cinemaBooking = getCinemaBooking()

  return (
    <main className="mall-services-page">
      {/* HERO SECTION */}
      <section className="ms-hero" aria-labelledby="ms-title">
        <div className="container ms-hero-grid">
          <div className="ms-hero-copy">
            <span className="eyebrow ms-eyebrow">Mall Services &amp; Experiences</span>
            <h1 id="ms-title">More to Experience</h1>
            <p className="ms-hero-lead">
              Discover the services and experiences that make every visit to Kumbakonam
              Premier Mall more convenient and enjoyable.
            </p>
            <div className="ms-hero-actions">
              <a className="btn ms-btn-gold" href="#services-list">
                Explore Services <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <Link className="btn btn-glass" to="/visitor-guide">
                Plan Your Visit
              </Link>
            </div>
          </div>

          <figure className="ms-hero-visual">
            <img
              src="/assets/entertainment/cinema.webp"
              alt="Illustrative cinema auditorium at a modern shopping destination"
              fetchpriority="high"
            />
            <figcaption>Illustrative image</figcaption>
          </figure>
        </div>
      </section>

      {/* SERVICES & EXPERIENCES GRID */}
      <section
        className="section container"
        id="services-list"
        aria-labelledby="ms-services-heading"
        tabIndex={-1}
      >
        <SectionHeading
          id="ms-services-heading"
          eyebrow="Visitor Services"
          title="Services & experiences at a glance."
          text="Confirmed visitor amenities, general guidance, and details currently awaiting confirmation from mall management."
        />

        <div className="ms-grid">
          {mallServices.map(service => {
            const Icon = service.icon

            return (
              <article className={`ms-card ms-card-${service.tone}`} key={service.id}>
                <div className="ms-card-top">
                  <span className="ms-icon-badge" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className={`ms-status ms-status-${service.tone}`}>
                    {service.status}
                  </span>
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                {service.isCinema && (
                  <div className="ms-card-actions">
                    {cinemaBooking ? (
                      <a
                        className="btn btn-white ms-booking-btn"
                        href={cinemaBooking.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Ticket size={16} aria-hidden="true" />
                        Book Movie Tickets
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="ms-pending-note">
                        Online booking details coming soon.
                      </p>
                    )}

                    <Link className="text-link" to={service.internalLink.to}>
                      {service.internalLink.label}{' '}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                )}

                {!service.isCinema && service.internalLink && (
                  <div className="ms-card-actions">
                    <Link className="text-link" to={service.internalLink.to}>
                      {service.internalLink.label}{' '}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </section>

      {/* QUICK DISCOVERY */}
      <section className="section soft-section" aria-labelledby="ms-quick-heading">
        <div className="container">
          <SectionHeading
            id="ms-quick-heading"
            eyebrow="Quick Discovery"
            title="Everything you need for your visit."
          />

          <nav className="ms-quick-grid" aria-label="Quick discovery">
            {quickLinks.map(item => {
              const Icon = item.icon
              if (item.external) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ms-quick-card"
                  >
                    <span className="ms-quick-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <b>{item.label}</b>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )
              }

              return (
                <Link key={item.label} to={item.to} className="ms-quick-card">
                  <span className="ms-quick-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <b>{item.label}</b>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              )
            })}
          </nav>
        </div>
      </section>
    </main>
  )
}
