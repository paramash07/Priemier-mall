export const routeMeta = {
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
    description: 'Check for confirmed shopping offers, promotions and events at Kumbakonam Premier Mall.'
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

export function getRouteMeta(pathname) {
  const route = pathname.replace(/\/+$/, '').toLowerCase() || '/'
  return routeMeta[route] || {
    title: 'Page Not Found | Kumbakonam Premier Mall',
    description: 'Kumbakonam Premier Mall in Tamil Nadu.'
  }
}
