
import { useEffect, useRef } from 'react'
import { Link, Routes, Route, useLocation } from 'react-router-dom'
import { getRouteMeta } from './config/routeMeta'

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

function ScrollToTop() {
  const { pathname } = useLocation()
  const previousPath = useRef(pathname)

  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1))
    if (section) {
      section.scrollIntoView({ behavior: 'instant' })
      section.focus({ preventScroll: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
      if (previousPath.current !== pathname) {
        document.getElementById('main-content')?.focus({ preventScroll: true })
      }
    }
    previousPath.current = pathname

    const meta = getRouteMeta(pathname)
    document.title = meta.title
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      document.querySelector(selector)?.setAttribute('content', meta.description)
    }
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      document.querySelector(selector)?.setAttribute('content', meta.title)
    }
  }, [pathname])

  return null
}

function NotFound() {
  return (
    <main className="section container not-found">
      <span className="eyebrow">404 · PAGE NOT FOUND</span>
      <h1>Looks like this page took a wrong turn.</h1>
      <p>The page you're looking for doesn't exist or may have moved.</p>
      <Link to="/" className="btn btn-primary">Back to Home</Link>
    </main>
  )
}

export default function App() {
  return (
    <div className="app-shell">
      <ScrollToTop />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />

      <div id="main-content" tabIndex={-1}>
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
          <Route path="/contact" element={<InfoPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <Footer />
    </div>
  )
}
