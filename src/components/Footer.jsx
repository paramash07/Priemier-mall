import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Clock,
  Instagram,
  Mail,
  MapPin,
  Phone
} from 'lucide-react'

import { mall } from '../config/mall'

const socialIcons = {
  Instagram
}

export default function Footer() {
  const contact = mall.inquiries.general

  return (
    <footer className="footer">
      <div className="container footer-main">
        {/* Mall branding */}
        <div className="footer-brand">
          <Link to="/" className="footer-brand-name">
            <img src={mall.logo} alt="" width="48" height="48" loading="lazy" />
            <b>Premier Mall</b>
            <small>Kumbakonam</small>
          </Link>

          <p>
            Shopping, dining and entertainment in Kumbakonam.
          </p>

          <div className="footer-social" aria-label="Social media">
            {mall.social.map(account => {
              const Icon = socialIcons[account.name]
              return (
                <a
                  key={account.name}
                  href={account.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={account.handle}
                >
                  {Icon && <Icon size={16} aria-hidden="true" />}
                  <span>{account.name}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )
            })}
          </div>
        </div>

        {/* Explore */}
        <div>
          <h2>Explore</h2>
          <Link to="/stores">Stores</Link>
          <Link to="/dining">Dining</Link>
          <Link to="/experiences">Experiences</Link>
          <Link to="/offers">Offers &amp; events</Link>
        </div>

        {/* Visitor links */}
        <div>
          <h2>Plan your visit</h2>
          <Link to="/visitor-guide">Visitor guide</Link>
          <Link to="/mall-services">Mall services</Link>
          <Link to="/mall-map">Mall map</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/about">About the mall</Link>
        </div>

        {/* Contact information */}
        <div className="footer-contact">
          <h2>Visitor information</h2>

          <p>
            <MapPin size={16} aria-hidden="true" />
            <span>{mall.address}</span>
          </p>

          <p>
            <Phone size={16} aria-hidden="true" />
            <a href={contact.phoneHref}>{contact.phone}</a>
          </p>

          <p>
            <Mail size={16} aria-hidden="true" />
            <a href={contact.emailHref}>{contact.email}</a>
          </p>

          <p className="footer-contact-note">{mall.contactNote}</p>

          <p className="footer-hours">
            <Clock size={16} aria-hidden="true" />
            <span>
              <strong>{mall.tentativeHours.timing}</strong>
              <small>{mall.tentativeHours.disclaimer}</small>
            </span>
          </p>

          <a
            className="footer-map-link"
            href={mall.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Directions <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {mall.name}. All rights reserved.
        </span>
      </div>
    </footer>
  )
}
