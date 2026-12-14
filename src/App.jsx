
import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'

import Home from './pages/Home'
import Directory from './pages/Directory'
import Entertainment from './pages/Entertainment'
import MallServices from './pages/MallServices'
import VisitorGuide from './pages/VisitorGuide'
import InfoPage from './pages/InfoPage'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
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
        <Route path="/offers" element={<InfoPage type="offers" />} />
        <Route path="/visitor-guide" element={<VisitorGuide />} />
        <Route path="/mall-map" element={<InfoPage type="mall-map" />} />
        <Route path="/about" element={<InfoPage type="about" />} />
        <Route path="/contact" element={<InfoPage type="contact" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </div>
  )
}
