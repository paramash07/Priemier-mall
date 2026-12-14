
import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'

import Home from './pages/Home'
import About from './pages/About'
import Directory from './pages/Directory'
import Entertainment from './pages/Entertainment'
import MallMap from './pages/MallMap'
import MallServices from './pages/MallServices'
import Offers from './pages/Offers'
import VisitorGuide from './pages/VisitorGuide'
import InfoPage from './pages/InfoPage'

const routeMeta = {
  '/': {
    title: 'Kumbakonam Premier Mall | Shop. Dine. Discover.',
    description: 'Discover shopping, dining, entertainment, visitor services and experiences at Kumbakonam Premier Mall.'
  },
  '/stores': {
    title: 'Stores | Kumbakonam Premier Mall',
    description: 'Browse confirmed fashion, electronics and lifestyle stores at Kumbakonam Premier Mall.'
  },
  '/dining': {
    title: 'Dining | Kumbakonam Premier Mall',
    description: 'Explore food and drink destinations at Kumbakonam Premier Mall.'
  },
  '/experiences': {
    title: 'Experiences & Entertainment | Kumbakonam Premier Mall',
    description: 'Discover Vetri E-Square cinema and planned family entertainment experiences at Kumbakonam Premier Mall.'
  },
  '/mall-services': {
    title: 'Mall Services & Experiences | Kumbakonam Premier Mall',
    description: 'Explore visitor services, parking availability, cinema booking and quick discovery at Kumbakonam Premier Mall.'
  },
  '/visitor-guide': {
    title: 'Visitor Guide | Kumbakonam Premier Mall',
    description: 'Plan your visit with directions, indicative opening hours, parking availability and contact details.'
  },
  '/mall-map': {
    title: 'Mall Map | Kumbakonam Premier Mall',
    description: 'Check available floor information and browse the store and dining directories at Kumbakonam Premier Mall.'
  },
  '/offers': {
    title: 'Offers & Events | Kumbakonam Premier Mall',
    description: 'Discover upcoming shopping offers, special promotions and exciting happenings at Kumbakonam Premier Mall.'
  },
  '/about': {
    title: 'About Us | Kumbakonam Premier Mall',
    description: 'Get to know Kumbakonam Premier Mall in Tamil Nadu. Explore shops, dining, Vetri E-Square cinema and visitor information for your next visit.'
  },
  '/contact': {
    title: 'Contact Us | Kumbakonam Premier Mall',
    description: 'Get in touch with Kumbakonam Premier Mall for general and leasing enquiries.'
  }
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const meta = routeMeta[pathname] || {
      title: 'Page Not Found | Kumbakonam Premier Mall',
      description: 'Kumbakonam Premier Mall in Tamil Nadu.'
    }
    document.title = meta.title
    const descriptionTag = document.querySelector('meta[name="description"]')
    if (descriptionTag) descriptionTag.setAttribute('content', meta.description)
  }, [pathname])

  return null
}

function NotFound() {
  return (
    <main className="section container not-found">
      <span className="eyebrow">404 · PAGE NOT FOUND</span>
      <h1>Looks like this page took a wrong turn.</h1>
      <p>The page you're looking for doesn't exist or may have moved.</p>
      <a href="/" className="nav-cta">Back to Home</a>
    </main>
  )
}

export default function App() {
  return (
    <div className="app-shell">
      <ScrollToTop />
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stores" element={<Directory key="stores" />} />
        <Route path="/dining" element={<Directory key="dining" diningOnly />} />
        <Route path="/experiences" element={<Entertainment />} />
        <Route path="/mall-services" element={<MallServices />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/visitor-guide" element={<VisitorGuide />} />
        <Route path="/mall-map" element={<MallMap />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<InfoPage type="contact" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </div>
  )
}
