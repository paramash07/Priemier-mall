
import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

import {
  ArrowUpRight,
  ArrowRight,
  Search,
  ShoppingBag,
  Utensils,
  Sparkles,
  MapPin,
  CalendarDays,
  Clock3,
  Store
} from 'lucide-react'

import { stores } from '../data/mallData'
import { mall } from '../config/mall'
import SectionHeading from '../components/SectionHeading'
import StoreCard from '../components/StoreCard'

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
    number: '01',
    category: 'SHOPPING',
    title: <>Find your<br />next favourite.</>,
    link: 'Explore stores',
    path: '/stores',
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8',
    alt: 'Modern fashion retail shopping interior',
    className: 'exp-large'
  },
  {
    number: '02',
    category: 'DINING',
    title: <>Good food.<br />Great company.</>,
    link: 'Explore dining',
    path: '/dining',
    image:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5',
    alt: 'Contemporary restaurant interior',
    className: ''
  },
  {
    number: '03',
    category: 'ENTERTAINMENT',
    title: <>Let the fun<br />begin.</>,
    link: 'See experiences',
    path: '/experiences',
    image:
      'https://images.unsplash.com/photo-1511512578047-dfb367046420',
    alt: 'Gaming entertainment setup',
    className: ''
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
    const search = query.toLowerCase().trim()

    if (!search) return []

    return stores
      .filter(store =>
        [
          store.name,
          store.category,
          store.description
        ].some(value =>
          String(value || '').toLowerCase().includes(search)
        )
      )
      .slice(0, 4)
  }, [query])

  return (
    <section className="section container">

      <SectionHeading
        eyebrow="FIND YOUR FAVOURITE"
        title="What are you in the mood for?"
        text="A little browsing, a delicious bite or a fun day out. It all starts here."
      />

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
          placeholder="Search stores, categories and more..."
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
                to="/stores"
              >
                <b>{store.name}</b>
                <span>
                  {store.category || 'Mall store'}
                  {' · '}
                  {store.floor || 'Floor details pending'}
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

    </section>
  )
}

export default function Home() {
  const reduceMotion = useReducedMotion()

  return (
    <main className="home-page">

      {/* HERO SECTION */}

      <section className="hero">
        <img
          className="hero-photo"
          src="https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=1600&q=85"
          srcSet="https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=960&q=85 960w, https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=1600&q=85 1600w, https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=2000&q=85 2000w"
          sizes="(max-width: 650px) 720px, 100vw"
          alt=""
          fetchpriority="high"
        />
        <div className="hero-shade" aria-hidden="true" />

        <div className="container hero-content">

          <motion.div
            initial={reduceMotion ? false : 'hidden'}
            animate="show"
            variants={fade}
          >
            <span className="hero-kicker">
              <span />
              A NEW WAY TO SPEND YOUR DAY
            </span>

            <h1>
              Good days<br />
              start <em>here.</em>
            </h1>

            <p>
              From the little things you love to the moments
              you'll remember. Discover Kumbakonam Premier Mall
              and start planning your next day out.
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

          <div className="hero-note">
            <span>01 / 04</span>
            <span>SHOP · DINE · DISCOVER</span>
          </div>

        </div>

        <div className="hero-sticker">
          <Sparkles size={18} />
          <span>
            Make room<br />
            for fun.
          </span>
        </div>
      </section>


      {/* QUICK NAVIGATION */}

      <section className="quick-strip container">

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

      </section>


      <MallSearch />


      {/* EXPERIENCE SECTION */}

      <section className="section soft-section">
        <div className="container">

          <SectionHeading
            eyebrow="A PLACE FOR EVERY PLAN"
            title="Make a day of it."
            text="Whether it's a quick stop or a full day out, there's always something to discover."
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
                key={card.number}
                className={card.className || undefined}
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
                    src={`${card.image}?w=900&q=85`}
                    srcSet={`${card.image}?w=480&q=85 480w, ${card.image}?w=900&q=85 900w, ${card.image}?w=1200&q=85 1200w`}
                    sizes={card.className
                      ? '(max-width: 650px) calc(100vw - 34px), (max-width: 1000px) calc(100vw - 48px), 455px'
                      : '(max-width: 650px) calc(100vw - 34px), (max-width: 1000px) 50vw, 337px'}
                    alt={card.alt}
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="exp-overlay">
                    <span>
                      {card.number} / {card.category}
                    </span>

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
            Illustrative imagery. Mall facilities and tenant details
            will be updated with confirmed information.
          </p>

        </div>
      </section>


      {/* STORE DIRECTORY */}

      <section className="section container">

        <SectionHeading
          eyebrow="THE MALL DIRECTORY"
          title="Meet your new favourites."
          text="Explore the stores and destinations at Kumbakonam Premier Mall."
          action={
            <Link className="text-link" to="/stores">
              View all stores
              <ArrowUpRight size={17} />
            </Link>
          }
        />

        {stores.length > 0 ? (
          <div className="store-grid">
            {stores.slice(0, 4).map(store => (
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


      {/* OFFERS SECTION */}

      <section className="offer-band">
        <div className="container offer-inner">

          <div>
            <span className="eyebrow light">
              LITTLE EXTRAS, BIG SMILES
            </span>

            <h2>
              There's always<br />
              <em>more to discover.</em>
            </h2>

            <p>
              Stay tuned for seasonal offers, special events
              and exciting announcements.
            </p>

            <Link className="btn btn-white" to="/offers">
              Explore offers
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="offer-orbit">
            <span>
              GOOD<br />
              THINGS<br />
              HAPPEN<br />
              HERE
            </span>
            <Sparkles />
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
                {mall.openingHours || 'Timings to be confirmed'}
              </small>
            </span>
          </div>

          <div>
            <CalendarDays />
            <span>
              <b>What's on</b>
              <small>Events and activities coming soon</small>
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
