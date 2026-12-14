import { ArrowDown, ArrowUpRight, Clapperboard, Info, ShoppingBag, Utensils } from 'lucide-react'
import { Link } from 'react-router-dom'

import { mall } from '../config/mall'
import './About.css'

const destinations = [
  {
    title: 'Shopping',
    description: 'Browse fashion, footwear, electronics and accessories, from everyday essentials to gifts.',
    label: 'Browse stores',
    path: '/stores',
    icon: ShoppingBag
  },
  {
    title: 'Dining',
    description: 'Find a quick bite, a meal with friends or something sweet to end the day.',
    label: 'Explore dining',
    path: '/dining',
    icon: Utensils
  },
  {
    title: 'Entertainment',
    description: `Make a movie part of your visit at ${mall.cinema.name}.`,
    label: 'See experiences',
    path: '/experiences',
    icon: Clapperboard
  },
  {
    title: 'Visitor Services',
    description: 'Check parking information and find guidance for family visits and accessibility.',
    label: 'View mall services',
    path: '/mall-services',
    icon: Info
  }
]

export default function About() {
  return (
    <main className="page-main about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="container about-hero-grid">
          <div className="about-hero-copy">
            <span className="eyebrow">Kumbakonam, Tamil Nadu</span>
            <h1 id="about-title">Welcome to <span>{mall.name}</span></h1>
            <p>A destination for shopping, dining and entertainment in Kumbakonam. Come for a favourite store, meet over a meal or make an evening of it with a film.</p>
            <a className="btn btn-white" href="#about-explore">
              Explore the mall <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
          <figure className="about-photo about-hero-photo">
            <img
              src="/assets/directory/stores-hero.webp"
              alt="Clothing racks and displays in a warmly lit boutique"
              fetchpriority="high"
            />
            <figcaption>Illustrative image</figcaption>
          </figure>
        </div>
      </section>

      <section className="container about-story" aria-labelledby="about-story-title">
        <div className="about-story-copy">
          <h2 id="about-story-title">Our Story</h2>
          <p>Kumbakonam Premier Mall gives people in Kumbakonam a place to meet and spend time together. A visit might start with a stop for everyday essentials and turn into lunch with a friend.</p>
          <p>Whether you live nearby or are visiting town, you can plan a visit around the people you’re with and the time you have.</p>
        </div>
        <figure className="about-photo about-story-photo">
          <img
            src="/assets/directory/dining-hero.webp"
            alt="Restaurant tables under warm pendant lights"
            loading="lazy"
            decoding="async"
          />
          <figcaption>Illustrative image</figcaption>
        </figure>
      </section>

      <section className="about-discovery" aria-labelledby="about-explore">
        <div className="container">
          <h2 id="about-explore" tabIndex={-1}>Explore the mall</h2>
          <div className="about-destinations">
            {destinations.map(({ title, description, label, path, icon: Icon }) => (
              <article className="about-destination" key={path}>
                <span className="about-destination-icon" aria-hidden="true"><Icon size={22} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
                <Link className="text-link" to={path}>
                  {label} <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-visit" aria-labelledby="about-visit-title">
        <div className="container about-visit-inner">
          <div>
            <h2 id="about-visit-title">Ready to visit?</h2>
            <p>Find directions, check opening hours and get the details you need before you leave.</p>
          </div>
          <Link className="btn btn-white" to="/visitor-guide">
            Plan your visit <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
