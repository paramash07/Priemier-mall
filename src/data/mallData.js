
export const categories = [
  'All',
  'Clothing',
  'Electronics',
  'Accessories'
]

export const foodCategory = 'Food & Drink'
export const pendingFloor = 'To be confirmed'

export const retailStores = [
  { id: 'adidas', name: 'Adidas', category: 'Clothing', floor: 'First Floor', image: '/assets/shops/adidas.png' },
  { id: 'the-pant-project', name: 'The Pant Project', category: 'Clothing', floor: 'Third Floor', image: '/assets/shops/the-pant-project.png' },
  { id: 'iplanet', name: 'iPlanet', category: 'Electronics', floor: 'First Floor', image: '/assets/shops/iplanet.png' },
  { id: 'max', name: 'Max Fashion', category: 'Clothing', floor: 'Second Floor', image: '/assets/shops/max.png' },
  { id: 'lenskart', name: 'Lenskart', category: 'Accessories', floor: 'First Floor', image: '/assets/shops/lenskart.png' },
  { id: 'reliance-digital', name: 'Reliance Digital', category: 'Electronics', floor: 'Third Floor', image: '/assets/shops/reliance-digital.png' },
  { id: 'crocs', name: 'Crocs', category: 'Clothing', floor: 'First Floor', image: '/assets/shops/crocs.png' },
  { id: 'joyalukkas', name: 'Joyalukkas', category: 'Accessories', floor: 'Second Floor', image: '/assets/shops/joyalukkas.png' },
  { id: 'wildcraft', name: 'Wildcraft', category: 'Accessories', floor: 'First Floor', image: '/assets/shops/wildcraft.png' }
]

export const diningStores = [
  { id: 'belgian-waffle', name: 'The Belgian Waffle Co.', category: foodCategory, floor: 'Fourth Floor', image: '/assets/shops/belgian-waffle.png' },
  // Burger King's logo requires permission for public use. Keep this entry text-only until an approved asset is supplied.
  { id: 'burger-king', name: 'Burger King', category: foodCategory, floor: 'Fourth Floor' },
  { id: 'kfc', name: 'KFC', category: foodCategory, floor: 'Fourth Floor', image: '/assets/shops/kfc.png' },
  { id: 'subway', name: 'Subway', category: foodCategory, floor: 'Fourth Floor', image: '/assets/shops/subway.png' },
  { id: 'chicking', name: 'ChicKing', category: foodCategory, floor: pendingFloor, image: '/assets/shops/chicking.png' },
  { id: 'gopizza', name: 'GOPIZZA', category: foodCategory, floor: pendingFloor, image: '/assets/shops/gopizza.png' },
  { id: 'wow-momo', name: 'WOW! Momo', category: foodCategory, floor: pendingFloor, image: '/assets/shops/wow-momo.png' },
  { id: 'rolls-king', name: 'Rolls King', category: foodCategory, floor: pendingFloor, image: '/assets/shops/rolls-king.png' },
  { id: 'beijing-bites', name: 'Beijing Bites', category: foodCategory, floor: pendingFloor, image: '/assets/shops/beijing-bites.png' },
  { id: 'mcdonalds', name: "McDonald's", category: foodCategory, floor: pendingFloor, image: '/assets/shops/mcdonalds.png' }
]

export const stores = [...retailStores, ...diningStores]

// Add confirmed mall experiences here once details are approved.
export const experiences = []

// Add confirmed, management-approved offers here:
// { id, title, store, detail, validUntil }
export const demoOffers = []
export const confirmedOffers = demoOffers

// Add confirmed, management-approved events here:
// { id, title, date, location, detail }
export const confirmedEvents = []
