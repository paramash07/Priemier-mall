import { ArrowUpRight, BriefcaseBusiness, Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

import SectionHeading from '../components/SectionHeading'
import { mall } from '../config/mall'

const inquiries = [
  { ...mall.inquiries.general, icon: Phone },
  { ...mall.inquiries.leasing, icon: BriefcaseBusiness }
]

export default function InfoPage() {
  return (
    <main className="page-main info-page">
      <section className="page-hero" aria-labelledby="contact-title">
        <div className="container contact-hero-layout">
          <div>
            <span className="eyebrow">Contact</span>
            <h1 id="contact-title">Get in touch.</h1>
            <p>Find details for general and leasing inquiries, or open the Visitor Guide for directions and hours.</p>
            <Link className="btn btn-primary" to="/visitor-guide">
              Visitor guide <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <aside className="contact-arrival" aria-label="Mall address and directions">
            <MapPin size={26} aria-hidden="true" />
            <address>{mall.address}</address>
            <a className="text-link" href={mall.mapUrl} target="_blank" rel="noopener noreferrer">
              Get directions <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </aside>
        </div>
      </section>

      <section className="section container" aria-labelledby="contact-details">
        <SectionHeading id="contact-details" title="Inquiries and opening hours" text={mall.contactNote} />

        <div className="info-card-grid">
          {inquiries.map(({ title, phoneHref, phone, emailHref, email, icon: Icon }) => (
            <article className="info-card" key={title}>
              <div className="info-icon"><Icon aria-hidden="true" /></div>
              <h3>{title}</h3>
              <div className="info-contact-links">
                <a href={phoneHref}><Phone size={16} aria-hidden="true" />{phone}</a>
                <a href={emailHref}><Mail size={16} aria-hidden="true" />{email}</a>
              </div>
            </article>
          ))}

          <article className="info-card info-hours">
            <div className="info-icon"><Clock3 aria-hidden="true" /></div>
            <h3>Opening hours</h3>
            <p>{mall.tentativeHours.timing}</p>
            <p>{mall.tentativeHours.disclaimer}</p>
          </article>
        </div>
      </section>
    </main>
  )
}
