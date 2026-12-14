
import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

import {
  ArrowUpRight,
  ArrowRight,
  Clapperboard,
  Search,
  ShoppingBag,
  Utensils,
  Sparkles,
  MapPin,
  CalendarDays,
  Clock3,
  Store
} from 'lucide-react'

import { diningStores, foodCategory, pendingFloor, retailStores, stores } from '../data/mallData'
import { mallServices } from '../data/servicesData'
import { getCinemaBooking, mall } from '../config/mall'
import { normalizeDirectorySearch } from '../utils/directorySearch'
import SectionHeading from '../components/SectionHeading'
import StoreCard from '../components/StoreCard'
import './Home.css'

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  }
}

const experienceCards = [
  {
    key: 'shopping',
    title: 'Shopping',
    link: 'Explore stores',
    path: '/stores',
    image: '/assets/directory/stores-hero.webp',
    alt: 'Modern fashion retail shopping interior'
  },
  {
    key: 'dining',
    title: 'Dining',
    link: 'Explore dining',
    path: '/dining',
    image: '/assets/directory/dining-hero.webp',
    alt: 'Contemporary restaurant interior'
  },
  {
    key: 'entertainment',
    title: 'Cinema',
    link: 'Explore entertainment',
    path: '/experiences#cinema',
    image: '/assets/entertainment/hero.webp',
    alt: 'Red seats in a cinema auditorium'
  },
  {
    key: 'experiences',
    title: 'Family experiences',
    link: 'View planned concepts',
    path: '/experiences#family',
    image: '/assets/entertainment/family.webp',
    alt: 'Family spending time together at an arcade'
  }
]

function MallSearch() {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  function clearSearch() {
    setQuery('')
    inputRef.current?.focus()
  }

  const matches = useMemo(() => {
    const search = normalizeDirectorySearch(query)

    if (!search) return []

    return stores
      .filter(store =>
        [
          store.name,
          store.category,
          store.description,
          store.floor
        ].some(value =>
          normalizeDirectorySearch(value).includes(search)
        )
      )
      .slice(0, 4)
  }, [query])

  return (
    <div className="mall-search" role="search" aria-label="Mall directory">

      <div className="search-box">
        <Search aria-hidden="true" />

        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={event => setQuery(event.target.value)}
          onKeyDown={event => {
            if (event.key === 'Escape' && query) {
              event.preventDefault()
              clearSearch()
            }
          }}
          placeholder="Search brands, categories or floors"
          aria-label="Search mall directory"
        />

        {query && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Clear search"
          >
            Clear
          </button>
        )}
      </div>

      <div className={query.trim() ? 'search-results' : undefined} aria-live="polite">
        {query.trim() && (
          matches.length > 0 ? (
            matches.map(store => (
              <Link
                key={store.id}
                to={`${store.category === foodCategory ? '/dining' : '/stores'}#store-${store.id}`}
              >
                <b>{store.name}</b>
                <span>
                  {store.category || 'Mall store'}
                  {' · '}
                  {store.floor && store.floor !== pendingFloor ? store.floor : 'Floor details to be confirmed'}
                </span>
              </Link>
            ))
          ) : (
            <p>
              {stores.length === 0
                ? 'The official store directory is coming soon.'
                : 'No matching stores found. Try another search.'
              }
            </p>
          )
        )}
      </div>

      <div className="category-pills">
        <Link to="/stores">
          Fashion & lifestyle <ArrowUpRight />
        </Link>

        <Link to="/dining">
          Food & drink <ArrowUpRight />
        </Link>

        <Link to="/experiences">
          Family fun <ArrowUpRight />
        </Link>

        <Link to="/stores">
          Everyday essentials <ArrowUpRight />
        </Link>
      </div>

    </div>
  )
}

export default function Home() {
  const reduceMotion = useReducedMotion()
  const cinemaBooking = getCinemaBooking()

  return (
    <main className="home-page">

      {/* HERO SECTION */}

      <section className="hero" aria-labelledby="home-title">
        <div className="hero-content">

          <motion.div
            className="motion-reveal"
            initial={reduceMotion ? false : 'hidden'}
            animate="show"
            variants={fade}
          >
            <span className="hero-kicker">Kumbakonam Premier Mall</span>

            <h1 id="home-title">
              Good days<br />
              start <em>here.</em>
            </h1>

            <p>
              A favourite store, a meal together, a film on the big screen. Make a day of it in Kumbakonam.
            </p>

            <div className="hero-actions">
              <Link className="btn btn-primary" to="/stores">
                Explore the mall
                <ArrowUpRight size={18} />
              </Link>

              <Link className="btn btn-glass" to="/visitor-guide">
                Plan your visit
                <ArrowRight size={17} />
              </Link>
            </div>
          </motion.div>

        </div>

        <figure className="hero-visual">
          <img
            className="hero-photo"
            src="https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=1600&q=85"
            srcSet="https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=960&q=85 960w, https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=1600&q=85 1600w, https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=2000&q=85 2000w"
            sizes="100vw"
            alt="Illustrative shopping centre atrium with multiple retail levels"
            fetchpriority="high"
          />
          <figcaption>Illustrative image</figcaption>
        </figure>
      </section>


      {/* QUICK NAVIGATION */}

      <nav aria-label="Explore the mall" className="quick-strip container">

        <Link to="/stores">
          <span className="quick-icon peach">
            <ShoppingBag />
          </span>
          <span>
            <b>Shop</b>
            <small>Find your favourites</small>
          </span>
          <ArrowUpRight />
        </Link>

        <Link to="/dining">
          <span className="quick-icon yellow">
            <Utensils />
          </span>
          <span>
            <b>Dine</b>
            <small>Take a tasty break</small>
          </span>
          <ArrowUpRight />
        </Link>

        <Link to="/experiences">
          <span className="quick-icon lilac">
            <Sparkles />
          </span>
          <span>
            <b>Experience</b>
            <small>Make memories</small>
          </span>
          <ArrowUpRight />
        </Link>

        <Link to="/mall-map">
          <span className="quick-icon mint">
            <MapPin />
          </span>
          <span>
            <b>Find your way</b>
            <small>Explore the mall</small>
          </span>
          <ArrowUpRight />
        </Link>

      </nav>


      {/* EXPERIENCE SECTION */}

      <section className="section soft-section home-discovery">
        <div className="container">

          <SectionHeading
              eyebrow="Explore Premier Mall"
            title="Make a day of it."
            action={
              <Link className="text-link" to="/experiences">
                Explore experiences
                <ArrowUpRight size={17} />
              </Link>
            }
          />

          <div className="experience-grid">

            {experienceCards.map((card, index) => (
              <motion.div
                key={card.key}
                className="motion-reveal"
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.48,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1]
                }}
              >
                <Link to={card.path} className="experience-card">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="exp-overlay">
                    <h3>{card.title}</h3>

                    <b>
                      {card.link}
                      <ArrowUpRight />
                    </b>
                  </div>
                </Link>
              </motion.div>
            ))}

          </div>

          <p className="section-note">
            Illustrative imagery.
          </p>

        </div>
      </section>


      {/* STORE DIRECTORY */}

      <section className="section container home-directory">

        <SectionHeading
          eyebrow="The mall directory"
          title="Meet your new favourites."
          action={
            <Link className="text-link" to="/stores">
              View all stores
              <ArrowUpRight size={17} />
            </Link>
          }
        />

        <MallSearch />

        {retailStores.length > 0 ? (
          <div className="store-grid">
            {retailStores.slice(0, 4).map(store => (
              <StoreCard key={store.id} store={store} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Store size={32} />
            </div>

            <h3>Store directory coming soon</h3>

            <p>
              We're preparing the official store directory.
              Check back soon for confirmed shops and brands.
            </p>

            <Link className="btn btn-primary" to="/visitor-guide">
              Plan your visit
              <ArrowUpRight size={17} />
            </Link>
          </div>
        )}

      </section>


      {diningStores.length > 0 && (
        <section className="home-dining" aria-labelledby="home-dining-title">
          <div className="container home-dining-layout">
            <div className="home-chapter-copy">
              <span className="eyebrow">Dining</span>
              <h2 id="home-dining-title">Good food.<br />Better company.</h2>
              <p>Pick up a quick bite, meet over lunch, or make time for something sweet.</p>
              <Link className="btn btn-primary" to="/dining">
                Browse dining <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <ul className="home-dining-selection" aria-label="Featured dining brands">
              {diningStores.filter(store => store.image).slice(0, 4).map(store => (
                <li key={store.id}>
                  <Link to={`/dining#store-${store.id}`}>
                    <img src={store.image} alt="" loading="lazy" decoding="async" />
                    <span>{store.name}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="home-cinema" aria-labelledby="home-cinema-title">
        <div className="container home-cinema-layout">
          <figure>
            <img src="/assets/entertainment/cinema.webp" alt="Plush red cinema seats in a dark auditorium" loading="lazy" decoding="async" />
            <figcaption>Illustrative image</figcaption>
          </figure>
          <div className="home-chapter-copy">
            <span className="eyebrow"><Clapperboard size={17} aria-hidden="true" /> At the cinema</span>
            <h2 id="home-cinema-title">{mall.cinema.name}</h2>
            <p>Make a film part of your day out, from an afternoon show to an evening with friends.</p>
            <div className="home-chapter-actions">
              {cinemaBooking && (
                <a className="btn btn-white" href={cinemaBooking.url} target="_blank" rel="noopener noreferrer">
                  Book movie tickets <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              )}
              <Link className="text-link" to="/experiences">Explore entertainment <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* OFFERS SECTION */}

      <section className="offer-band">
        <div className="container offer-inner">

          <div>
            <h2>
              Offers &amp; events
            </h2>

            <p>
              Check for confirmed promotions and event updates from the mall.
            </p>

          </div>

          <Link className="btn btn-white" to="/offers">
            Explore offers
            <ArrowUpRight size={18} />
          </Link>

        </div>
      </section>


      {/* MALL SERVICES & EXPERIENCES PREVIEW */}

      <section className="section soft-section home-services" aria-labelledby="home-services-heading">
        <div className="container">
          <SectionHeading
            id="home-services-heading"
            eyebrow="Mall Services & Experiences"
            title="Designed around your visit."
            action={
              <Link className="text-link" to="/mall-services">
                Explore All Services
                <ArrowUpRight size={17} />
              </Link>
            }
          />

          <div className="services-preview-grid">
            {mallServices.filter(item => item.homePreview).map(service => {
              const Icon = service.icon
              return (
                <article className="service-preview-card" key={service.id}>
                  <div className="service-preview-top">
                    <span className="service-preview-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span className={`service-preview-status status-${service.tone}`}>
                      {service.status}
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>


      {/* VISITOR INFORMATION */}

      <section className="section container visit-preview">

        <div className="visit-copy">
          <span className="eyebrow">
            MAKE YOUR WAY HERE
          </span>

          <h2>
            Your next day out<br />
            is closer than you think.
          </h2>

          <p>
            Find visitor information, facilities and
            directions before you arrive.
          </p>

          <Link className="btn btn-primary" to="/visitor-guide">
            Plan your visit
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="visit-details">

          <div>
            <MapPin />
            <span>
              <b>Find us</b>
              <small>{mall.address}</small>
            </span>
          </div>

          <div>
            <Clock3 />
            <span>
              <b>Opening hours</b>
              <small>
                {mall.tentativeHours.timing} · {mall.tentativeHours.disclaimer}
              </small>
            </span>
          </div>

          <div>
            <CalendarDays />
            <span>
              <b>Enquiries</b>
              <small>
                <a href={mall.inquiries.general.phoneHref}>{mall.inquiries.general.phone}</a>
                {' · '}
                <a href={mall.inquiries.general.emailHref}>{mall.inquiries.general.email}</a>
              </small>
              <small>{mall.contactNote}</small>
            </span>
          </div>

          <a
            className="text-link"
            href={mall.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Directions
            <ArrowUpRight size={16} />
          </a>

        </div>
      </section>

    </main>
  )
}
