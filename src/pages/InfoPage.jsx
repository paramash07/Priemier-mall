
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  MapPin,
  Clock,
  Sparkles,
  CalendarDays
} from 'lucide-react'

import SectionHeading from '../components/SectionHeading'
import { demoOffers } from '../data/mallData'
import { mall } from '../config/mall'

const content = {
  experiences: {
    eyebrow: 'MAKE MEMORIES',
    title: 'A little more<br/>than shopping.',
    text: 'Discover ways to spend time together. Confirmed entertainment partners and activities will be added here.',
    cards: [
      ['Family time', 'A welcoming day out for all ages.', 'family'],
      ['Play & discover', 'Explore activities and entertainment.', 'play'],
      ['Special moments', 'Look out for seasonal celebrations.', 'celebrate']
    ]
  },

  offers: {
    eyebrow: 'GOOD THINGS AWAIT',
    title: 'A little something<br/>extra.',
    text: 'Check back for seasonal promotions, store offers and special mall-wide events.',
    cards: demoOffers.map(x => [x.title, x.detail, x.label])
  },

  'visitor-guide': {
    eyebrow: 'BEFORE YOU ARRIVE',
    title: 'Make your visit<br/>a breeze.',
    text: 'Useful visitor information in one place. Check with mall management for the latest visitor facilities and timings.',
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
    eyebrow: 'FIND YOUR WAY',
    title: 'Explore every<br/>corner.',
    text: 'A floor-wise directory and interactive map can be connected once the mall floor plan and tenant locations are confirmed.',
    cards: [
      ['Ground floor', 'Store directory and amenities — details pending.', 'G'],
      ['Level 1', 'Store directory and amenities — details pending.', '1'],
      ['Level 2 & above', 'Dining and experiences — details pending.', '2+']
    ]
  },

  about: {
    eyebrow: 'OUR PLACE',
    title: 'A place to<br/>come together.',
    text: 'Kumbakonam Premier Mall is presented here with a welcoming, community-first digital experience. Add the approved mall story, facilities and milestones here.',
    cards: [
      ['Shop', 'Discover a mix of stores and everyday finds.', '01'],
      ['Dine', 'Make room for a relaxed food break.', '02'],
      ['Enjoy', 'Create moments with friends and family.', '03']
    ]
  },

  contact: {
    eyebrow: 'WE’RE HERE TO HELP',
    title: 'Say hello.<br/>We’d love to hear from you.',
    text: 'Use the details approved by mall management to connect with visitors and partners.',
    cards: [
      ['General enquiries', 'Official phone and email to be added.', 'phone'],
      ['Leasing & partnerships', 'Add the mall management contact details.', 'business'],
      ['Feedback', 'Add an approved feedback channel.', 'message']
    ]
  }
}

export default function InfoPage({ type }) {
  const data = content[type] || content.about
  const icons = [MapPin, Sparkles, CalendarDays]

  return (
    <main className="page-main">

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow light">{data.eyebrow}</span>

          <h1 dangerouslySetInnerHTML={{ __html: data.title }} />

          <p>{data.text}</p>

          {type === 'contact' && (
            <Link className="btn btn-white" to="/visitor-guide">
              Visitor guide <ArrowUpRight size={18} />
            </Link>
          )}
        </div>
      </section>

      <section className="section container">

        <SectionHeading
          eyebrow="GOOD TO KNOW"
          title={type === 'offers' ? 'Discover what’s happening' : 'Everything in one place'}
          text="This section is ready for verified mall information and future content updates."
        />

        <div className="info-card-grid">
          {data.cards.map((c, i) => (
            <article className="info-card" key={c[0]}>
              <div className={`info-icon tone-${i}`}>
                <span>
                  {c[2].length < 3
                    ? c[2]
                    : (() => {
                        const I = icons[i % icons.length]
                        return <I />
                      })()
                  }
                </span>
              </div>

              <h3>{c[0]}</h3>
              <p>{c[1]}</p>
            </article>
          ))}
        </div>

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
            <h3>Interactive mall map coming next</h3>
            <p>
              Upload the approved floor plan to add clickable stores,
              amenities and directions.
            </p>
          </div>
        )}

        <p className="demo-note">
          Content placeholder: replace illustrative copy and pending
          details with mall-approved information before launch.
        </p>

      </section>
    </main>
  )
}
