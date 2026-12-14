
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  MapPin,
  Sparkles,
  CalendarDays
} from 'lucide-react'

import SectionHeading from '../components/SectionHeading'
import { demoOffers } from '../data/mallData'
import { mall } from '../config/mall'

const content = {
  offers: {
    eyebrow: 'Offers & events',
    title: 'A little something extra.',
    text: 'Find confirmed offers, promotions and events from around the mall.',
    cards: demoOffers.map(x => [x.title, x.detail, x.label])
  },

  'visitor-guide': {
    eyebrow: 'Visitor guide',
    title: 'Plan your visit.',
    text: 'Find directions to Kumbakonam Premier Mall and check the latest visitor information before you arrive.',
    cards: [
      [
        'Opening hours',
        mall.openingHours || 'Please confirm current timings with mall management.',
        'clock'
      ],
      [
        'Parking',
        'Parking availability and charges are to be confirmed.',
        'parking'
      ],
      [
        'Accessibility',
        'Please contact mall management for accessibility information.',
        'access'
      ]
    ]
  },

  'mall-map': {
    eyebrow: 'Mall map',
    title: 'Find your way.',
    text: 'Browse the store and dining directories for confirmed floor information.',
    cards: [
      ['Ground floor', 'Store directory and amenities — details pending.', 'G'],
      ['Level 1', 'Store directory and amenities — details pending.', '1'],
      ['Level 2 & above', 'Dining and experiences — details pending.', '2+']
    ]
  },

  about: {
    eyebrow: 'About the mall',
    title: 'A place to come together.',
    text: 'Explore shopping, dining and entertainment at Kumbakonam Premier Mall in Tamil Nadu.',
    cards: [
      ['Shop', 'Discover a mix of stores and everyday finds.', '01'],
      ['Dine', 'Make room for a relaxed food break.', '02'],
      ['Enjoy', 'Create moments with friends and family.', '03']
    ]
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Get in touch.',
    text: 'Reach the Kumbakonam Premier Mall team for general or leasing enquiries, or view the Visitor Guide for directions and hours.',
    cards: [
      [mall.inquiries.general.title, mall.inquiries.general, 'phone'],
      [mall.inquiries.leasing.title, mall.inquiries.leasing, 'business'],
      ['Opening hours', `${mall.tentativeHours.timing} — ${mall.tentativeHours.disclaimer}`, 'hours']
    ]
  }
}

export default function InfoPage({ type }) {
  const data = content[type] || content.about
  const icons = [MapPin, Sparkles, CalendarDays]

  return (
    <main className="page-main info-page">

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow light">{data.eyebrow}</span>

          <h1>{data.title}</h1>

          <p>{data.text}</p>

          {type === 'contact' && (
            <Link className="btn btn-white" to="/visitor-guide">
              Visitor guide <ArrowUpRight size={18} />
            </Link>
          )}
        </div>
      </section>

      <section className="section container">

        <SectionHeading title={type === 'offers' ? 'Discover what’s happening' : 'Good to know'} />

        {data.cards.length > 0 ? (
          <div className="info-card-grid">
            {data.cards.map(([title, text, marker], index) => {
              const Icon = icons[index % icons.length]

              return (
                <article className="info-card" key={title}>
                  <div className={`info-icon tone-${index}`} aria-hidden="true">
                    {marker.length < 3 ? marker : <Icon />}
                  </div>
                  <h3>{title}</h3>
                  {typeof text === 'object' && text !== null ? (
                    <p>
                      <a href={text.phoneHref}>{text.phone}</a>
                      {' · '}
                      <a href={text.emailHref}>{text.email}</a>
                    </p>
                  ) : (
                    <p>{text}</p>
                  )}
                </article>
              )
            })}
          </div>
        ) : (
          <div className="visitor-callout info-empty">
            <div>
              <h3>Offers and events are to be confirmed</h3>
              <p>Check back for mall announcements.</p>
            </div>
            <Link className="text-link" to="/stores">
              Explore stores <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}

        {type === 'visitor-guide' && (
          <div className="visitor-callout">
            <div>
              <h3>Find Kumbakonam Premier Mall</h3>
              <p>{mall.address}</p>
            </div>

            <a
              className="btn btn-primary"
              href={mall.mapUrl}
              target="_blank"
              rel="noreferrer"
            >
              Get Directions <ArrowUpRight size={18} />
            </a>
          </div>
        )}

        {type === 'mall-map' && (
          <div className="map-placeholder">
            <MapPin size={34} />
            <h3>Floor plan to be confirmed</h3>
            <p>
              The directories show the floor information currently available for stores and dining.
            </p>
            <div className="info-map-actions">
              <Link className="text-link" to="/stores">Store directory <ArrowUpRight size={16} aria-hidden="true" /></Link>
              <Link className="text-link" to="/dining">Dining directory <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        )}

      </section>
    </main>
  )
}
