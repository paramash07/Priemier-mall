import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  Baby,
  Blocks,
  CalendarDays,
  ChevronDown,
  Clapperboard,
  Flag,
  Gamepad2,
  Heart,
  PartyPopper,
  Puzzle,
  Target,
  Ticket,
  Trophy,
  UsersRound
} from 'lucide-react'
import { getCinemaBooking, mall } from '../config/mall'
import './Entertainment.css'

const imageRoot = '/assets/entertainment'

const destinations = [
  { id: 'cinema', label: 'Cinema', icon: Clapperboard },
  { id: 'kids-play', label: 'Kids play', icon: Blocks },
  { id: 'gaming', label: 'Gaming', icon: Gamepad2 },
  { id: 'family', label: 'Family time', icon: Heart }
]

const kidsConcepts = [
  { title: 'Little Explorers', description: 'Soft-play and climbing ideas for curious little adventurers.', icon: Blocks },
  { title: 'Toddler Play', description: 'A play-space concept designed around younger children.', icon: Baby },
  { title: 'Interactive Fun', description: 'Hands-on games that invite children to experiment and play.', icon: Puzzle },
  { title: 'Family Play', description: 'Group activities for children and the grown-ups joining in.', icon: UsersRound }
]

const familyConcepts = [
  { title: 'Family Fun', description: 'Play ideas that bring different generations together.', icon: Heart },
  { title: 'Children’s Celebrations', description: 'Ideas for marking birthdays and other special occasions.', icon: PartyPopper },
  { title: 'Group Activities', description: 'Shared challenges for friends and families.', icon: UsersRound },
  { title: 'Weekend Experiences', description: 'Ideas for spending a little more time together.', icon: CalendarDays }
]

const gamingConcepts = [
  {
    title: 'Arcade Games',
    description: 'Classic arcade-style play and score challenges.',
    icon: Gamepad2,
    photo: { file: 'arcade.webp', alt: 'Colourful arcade machines under neon lights' }
  },
  {
    title: 'Racing Simulators',
    description: 'Virtual racing with a steering wheel and an on-screen track.',
    icon: Flag,
    photo: { file: 'racing.webp', alt: 'A player holding an arcade racing wheel' }
  },
  { title: 'Interactive Games', description: 'Game ideas that reward timing and quick reactions.', icon: Target },
  { title: 'Family-Friendly Challenges', description: 'Shared challenges designed around taking turns and playing together.', icon: Trophy }
]

function ExperiencePhoto({ file, alt, className = '' }) {
  return (
    <figure className={`entertainment-photo ${className}`}>
      <img src={`${imageRoot}/${file}`} alt={alt} loading="lazy" decoding="async" />
      <figcaption>Illustrative photo</figcaption>
    </figure>
  )
}

function ConceptCards({ items }) {
  return (
    <div className="entertainment-concept-grid">
      {items.map(({ title, description, icon: Icon, photo }) => (
        <article className="entertainment-concept" key={title}>
          {photo && <ExperiencePhoto {...photo} />}
          <div className="entertainment-concept-copy">
            <span className="entertainment-icon"><Icon size={21} aria-hidden="true" /></span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

export default function Entertainment() {
  const reduceMotion = useReducedMotion()
  const cinemaBooking = getCinemaBooking()

  return (
    <main className="entertainment-page">
      <section className="entertainment-hero" aria-labelledby="entertainment-title">
        <picture className="entertainment-hero-image">
          <source media="(max-width: 650px)" srcSet={`${imageRoot}/hero-mobile.webp`} />
          <img src={`${imageRoot}/hero.webp`} alt="" fetchpriority="high" />
        </picture>
        <div className="container entertainment-hero-inner">
          <motion.div
            className="entertainment-hero-copy motion-reveal"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease: 'easeOut' }}
          >
            <h1 id="entertainment-title">
              More Than Shopping. <span>It's Entertainment.</span>
            </h1>
            <p>Discover movies, family fun and exciting experiences at Kumbakonam Premier Mall.</p>
            <a className="btn entertainment-gold-button" href="#entertainment-experiences">
              Explore experiences <ArrowDown size={18} aria-hidden="true" />
            </a>
          </motion.div>
          <span className="entertainment-hero-caption">Illustrative photo</span>
        </div>
      </section>

      <nav
        className="container entertainment-jump-nav"
        id="entertainment-experiences"
        aria-label="Entertainment sections"
        tabIndex={-1}
      >
        {destinations.map(({ id, label, icon: Icon }) => (
          <a href={`#${id}`} key={id}>
            <Icon size={19} aria-hidden="true" />
            {label}
          </a>
        ))}
      </nav>

      <section className="container entertainment-cinema-section" id="cinema" aria-labelledby="cinema-title" tabIndex={-1}>
        <div className="entertainment-cinema">
          <div className="entertainment-cinema-copy">
            <span className="entertainment-icon"><Clapperboard size={24} aria-hidden="true" /></span>
            <h2 id="cinema-title">{mall.cinema.name}</h2>
            <p>Settle in for a big-screen story. A movie at Vetri E-Square is a chance to slow down and share the experience with friends or family.</p>

            <div className="entertainment-cinema-actions">
              {cinemaBooking ? (
                <a
                  className="btn entertainment-gold-button"
                  href={cinemaBooking.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Ticket size={18} aria-hidden="true" />
                  Book Movie Tickets
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              ) : (
                <p className="entertainment-booking-pending">
                  Online booking details will be available soon.
                </p>
              )}

              <details className="entertainment-cinema-details">
                <summary>Discover Cinema <ChevronDown size={17} aria-hidden="true" /></summary>
                <div>
                  <p>
                    {cinemaBooking
                      ? `Online ticket booking opens via ${cinemaBooking.platform} in a new tab. Check with mall management for branch-specific cinema details.`
                      : 'Check with mall management for branch-specific cinema and booking details before you visit.'}
                  </p>
                  <Link to="/visitor-guide">Visitor Guide <ArrowUpRight size={15} aria-hidden="true" /></Link>
                </div>
              </details>
            </div>
          </div>
          <ExperiencePhoto
            file="cinema.webp"
            alt="Rows of red seats in a dim cinema auditorium"
            className="entertainment-cinema-photo"
          />
        </div>
      </section>

      <section className="entertainment-section entertainment-kids" id="kids-play" aria-labelledby="kids-title" tabIndex={-1}>
        <div className="container">
          <div className="entertainment-heading">
            <h2 id="kids-title">Kids Play Zone</h2>
            <p>Planned Entertainment Concepts — Details to be confirmed.</p>
          </div>
          <div className="entertainment-split">
            <ExperiencePhoto file="play.webp" alt="Colourful indoor soft-play area with a ball pit" />
            <ConceptCards items={kidsConcepts} />
          </div>
        </div>
      </section>

      <section className="entertainment-section entertainment-gaming" id="gaming" aria-labelledby="gaming-title" tabIndex={-1}>
        <div className="container">
          <div className="entertainment-heading">
            <h2 id="gaming-title">Arcade &amp; Gaming</h2>
            <p>Gaming Zone — Final attractions to be confirmed.</p>
          </div>
          <ConceptCards items={gamingConcepts} />
        </div>
      </section>

      <section className="entertainment-section entertainment-family" id="family" aria-labelledby="family-title" tabIndex={-1}>
        <div className="container">
          <div className="entertainment-heading">
            <h2 id="family-title">Family Entertainment</h2>
            <p>Planned family experiences — Details to be confirmed.</p>
          </div>
          <div className="entertainment-split">
            <ConceptCards items={familyConcepts} />
            <ExperiencePhoto file="family.webp" alt="A family sharing time together in an indoor arcade" />
          </div>
        </div>
      </section>

      <section className="container entertainment-visit-section" aria-labelledby="entertainment-visit-title">
        <div className="entertainment-visit">
          <h2 id="entertainment-visit-title">Make Every Visit an Experience.</h2>
          <Link className="btn entertainment-gold-button" to="/visitor-guide">
            Visitor Guide <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
