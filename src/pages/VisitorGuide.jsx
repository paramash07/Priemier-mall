import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Building2,
  ChevronDown,
  CircleParking,
  Clock3,
  Compass,
  Instagram,
  Mail,
  Map,
  MapPin,
  MessageSquare,
  Phone
} from 'lucide-react'

import { mall } from '../config/mall'
import SectionHeading from '../components/SectionHeading'
import './VisitorGuide.css'

const socialIcons = {
  Instagram
}

const faqs = [
  {
    question: 'Where is Kumbakonam Premier Mall located?',
    answer:
      'Kumbakonam Premier Mall is located at 1/98, Sowdambika Nagar Road, Near Kumbam Ceramics, Chettimandapam, Ullur, Kumbakonam, Tamil Nadu 612001, India. You can use the Get Directions button on this page to open the location in Google Maps.'
  },
  {
    question: 'Is parking available?',
    answer:
      'Yes, parking facilities are available for mall visitors. Further parking details are awaiting confirmation from mall management.'
  },
  {
    question: 'How can visitors contact the mall?',
    answer:
      'Phone and email details for general and leasing inquiries are awaiting confirmation. Check the contact section for updates.'
  },
  {
    question: 'Where can visitors find the mall floor layout?',
    answer:
      'The official floor plan is awaiting approval. You can browse confirmed tenant listings and available floor labels on the Stores and Dining pages.'
  }
]

export default function VisitorGuide() {
  const inquiryCards = [
    { ...mall.inquiries.general, icon: MessageSquare },
    { ...mall.inquiries.leasing, icon: Building2 }
  ]

  return (
    <main className="visitor-guide-page">
      {/* HERO SECTION */}
      <section className="vg-hero" aria-labelledby="vg-title">
        <div className="container vg-hero-grid">
          <div className="vg-hero-copy">
            <span className="eyebrow vg-eyebrow">Visitor Guide</span>
            <h1 id="vg-title">Plan Your Visit</h1>
            <p className="vg-hero-lead">
              Welcome to Kumbakonam Premier Mall. Find directions, indicative timings,
              parking availability, and visitor support before you arrive.
            </p>
            <div className="vg-hero-actions">
              <a
                className="btn vg-btn-gold"
                href={mall.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a className="btn btn-glass" href="#contact-inquiries">
                Contact Us
              </a>
            </div>
          </div>

          <aside className="vg-glance-card" aria-label="Visit summary">
            <div className="vg-glance-header">
              <img
                src={mall.logo}
                alt={`${mall.name} emblem`}
                width="44"
                height="44"
              />
              <div>
                <b>{mall.name}</b>
                <small>Chettimandapam, Kumbakonam</small>
              </div>
            </div>

            <ul className="vg-glance-list">
              <li>
                <MapPin size={17} aria-hidden="true" />
                <span>1/98, Sowdambika Nagar Road, Kumbakonam 612001</span>
              </li>
              <li>
                <Clock3 size={17} aria-hidden="true" />
                <span>{mall.tentativeHours.timing} (Indicative)</span>
              </li>
              <li>
                <CircleParking size={17} aria-hidden="true" />
                <span>Visitor parking available</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      {/* LOCATION & OPENING HOURS */}
      <section className="section container" aria-labelledby="vg-arrival-heading">
        <SectionHeading
          id="vg-arrival-heading"
          eyebrow="Location & Hours"
          title="Getting here and opening times."
        />

        <div className="vg-primary-grid">
          <article className="vg-card vg-location-card" aria-labelledby="vg-location-heading">
            <div className="vg-card-top">
              <span className="vg-icon-badge" aria-hidden="true">
                <MapPin size={20} />
              </span>
              <span className="vg-tag">Verified Address</span>
            </div>

            <h3 id="vg-location-heading">Mall Location</h3>

            <address className="vg-address">
              {mall.addressLines.map(line => (
                <span key={line}>{line}</span>
              ))}
            </address>

            <div className="vg-card-footer">
              <a
                className="btn btn-primary"
                href={mall.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions <Compass size={17} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="vg-card vg-hours-card" aria-labelledby="vg-hours-heading">
            <div className="vg-card-top">
              <span className="vg-icon-badge" aria-hidden="true">
                <Clock3 size={20} />
              </span>
              <span className="vg-tag">Indicative Timing</span>
            </div>

            <h3 id="vg-hours-heading">Opening Hours</h3>

            <p className="vg-hours-value">{mall.tentativeHours.timing}</p>

            <p className="vg-hours-note">
              {mall.tentativeHours.disclaimer}
            </p>
          </article>
        </div>
      </section>

      {/* PARKING & FLOOR LAYOUT */}
      <section className="section soft-section" aria-labelledby="vg-facilities-heading">
        <div className="container">
          <SectionHeading
            id="vg-facilities-heading"
            eyebrow="Facilities & Layout"
            title="Arrival and mall directory."
          />

          <div className="vg-primary-grid">
            <article className="vg-card vg-parking-card" aria-labelledby="vg-parking-heading">
              <div className="vg-card-top">
                <span className="vg-icon-badge vg-icon-navy" aria-hidden="true">
                  <CircleParking size={21} />
                </span>
                <span className="vg-tag">Visitor Facility</span>
              </div>

              <h3 id="vg-parking-heading">Convenient Parking</h3>
              <p>
                Parking facilities are available for mall visitors at Kumbakonam Premier Mall.
                Additional parking details will be shared once confirmed by mall management.
              </p>
            </article>

            <article className="vg-card vg-layout-card" aria-labelledby="vg-layout-heading">
              <div className="vg-card-top">
                <span className="vg-icon-badge" aria-hidden="true">
                  <Map size={20} />
                </span>
                <span className="vg-tag">Coming Soon</span>
              </div>

              <h3 id="vg-layout-heading">Mall Layout &amp; Floor Information</h3>
              <p>
                Mall directory and floor layout details will be updated soon.
              </p>

              <div className="vg-inline-links">
                <Link className="text-link" to="/stores">
                  Browse stores <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <Link className="text-link" to="/dining">
                  Browse dining <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION & SOCIAL MEDIA */}
      <section
        className="section container"
        id="contact-inquiries"
        aria-labelledby="vg-contact-heading"
        tabIndex={-1}
      >
        <SectionHeading
          id="vg-contact-heading"
          eyebrow="Contact & Connect"
          title="Reach the mall team."
          text={mall.contactNote}
        />

        <div className="vg-contact-grid">
          {inquiryCards.map(item => {
            const Icon = item.icon
            return (
              <article className="vg-card vg-contact-card" key={item.title}>
                <div className="vg-card-top">
                  <span className="vg-icon-badge" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="vg-eyebrow-small">{item.title}</span>
                </div>

                <h3>{item.title}</h3>

                <div className="vg-contact-links">
                  <a href={item.phoneHref} className="vg-contact-row">
                    <Phone size={16} aria-hidden="true" />
                    <span>{item.phone}</span>
                  </a>
                  <a href={item.emailHref} className="vg-contact-row">
                    <Mail size={16} aria-hidden="true" />
                    <span>{item.email}</span>
                  </a>
                </div>
              </article>
            )
          })}
        </div>

        <div className="vg-social-strip" aria-label="Social media">
          <div>
            <h3>Follow Kumbakonam Premier Mall</h3>
            <p>Follow the mall on Instagram for updates.</p>
          </div>

          <div className="vg-social-actions">
            {mall.social.map(account => {
              const SocialIcon = socialIcons[account.name]
              return (
                <a
                  key={account.name}
                  href={account.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vg-social-link"
                >
                  {SocialIcon && <SocialIcon size={18} aria-hidden="true" />}
                  <span>{account.name}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* VISITOR ASSISTANCE & FAQS */}
      <section className="section soft-section" aria-labelledby="vg-faq-heading">
        <div className="container">
          <SectionHeading
            id="vg-faq-heading"
            eyebrow="Visitor Assistance"
            title="Frequently asked questions."
          />

          <div className="vg-faq-list">
            {faqs.map(item => (
              <details className="vg-faq-item" key={item.question}>
                <summary>
                  <span>{item.question}</span>
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
