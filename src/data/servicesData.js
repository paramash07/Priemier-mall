import {
  Accessibility,
  Car,
  Clapperboard,
  HelpCircle,
  Users,
  UtensilsCrossed
} from 'lucide-react'

export const mallServices = [
  {
    id: 'guest-assistance',
    title: 'Guest Assistance',
    description: 'Information and assistance for mall visitors.',
    status: 'Details to be confirmed',
    tone: 'pending',
    icon: HelpCircle,
    homePreview: true
  },
  {
    id: 'parking-facilities',
    title: 'Parking Facilities',
    description: 'Parking facilities are available for mall visitors.',
    status: 'Available',
    tone: 'available',
    icon: Car,
    homePreview: true
  },
  {
    id: 'accessibility',
    title: 'Accessibility',
    description: 'Information about lifts, escalators and accessible routes.',
    status: 'Details to be confirmed',
    tone: 'pending',
    icon: Accessibility,
    homePreview: false
  },
  {
    id: 'family-visits',
    title: 'Family Visits',
    description: 'Information to help families plan their mall visit.',
    status: 'General visitor information',
    tone: 'info',
    icon: Users,
    homePreview: false
  },
  {
    id: 'cinema-entertainment',
    title: 'Cinema & Entertainment',
    description: 'Enjoy big-screen cinema at Vetri E-Square and explore entertainment experiences at the mall.',
    status: 'Vetri E-Square',
    tone: 'feature',
    icon: Clapperboard,
    isCinema: true,
    internalLink: { label: 'Explore Experiences', to: '/experiences' },
    homePreview: true
  },
  {
    id: 'dining-refreshments',
    title: 'Dining & Refreshments',
    description: 'Browse the confirmed food and drink brands at Kumbakonam Premier Mall.',
    status: 'Available',
    tone: 'available',
    icon: UtensilsCrossed,
    internalLink: { label: 'Explore Dining', to: '/dining' },
    homePreview: true
  }
]
