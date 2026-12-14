
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  MapPin,
  Clock,
  Phone
} from 'lucide-react'

import { mall } from '../config/mall'

export default function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-main">

        {/* Mall branding */}
        <div className="footer-brand">
          <Link to="/" className="footer-brand-name">
            <b>Premier Mall</b>
            <small>Kumbakonam</small>
          </Link>

          <p>
            Shopping, dining and entertainment in Kumbakonam.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h2>Explore</h2>
          <Link to="/stores">Stores</Link>
          <Link to="/dining">Dining</Link>
          <Link to="/experiences">Experiences</Link>
          <Link to="/offers">Offers & events</Link>
        </div>

        {/* Visitor links */}
        <div>
          <h2>Plan your visit</h2>
          <Link to="/visitor-guide">Visitor guide</Link>
          <Link to="/mall-map">Mall map</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/about">About the mall</Link>
        </div>

        {/* Contact information */}
        <div className="footer-contact">
          <h2>Visitor information</h2>

          <p>
            <MapPin size={17} />
            <span>{mall.address}</span>
          </p>

          <p>
            <Clock size={17} />
            <span>
              {mall.openingHours || 'Opening hours to be confirmed'}
            </span>
          </p>

          {mall.phone ? (
            <p>
              <Phone size={17} />
              <a href={`tel:${mall.phone}`}>{mall.phone}</a>
            </p>
          ) : (
            <p>
              <Phone size={17} />
              <span>Contact number to be confirmed</span>
            </p>
          )}

          <a
            className="footer-map-link"
            href={mall.mapUrl}
            target="_blank"
            rel="noreferrer"
          >
            Get Directions <ArrowUpRight size={15} />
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
