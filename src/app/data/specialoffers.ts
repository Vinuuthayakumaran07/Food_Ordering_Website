export interface FoodOffer {
  id: number
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  isVegetarian: boolean
  isSpicy: boolean
  isNew?: boolean
  rating?: number
  prepTime?: string
}

export const specialOffers: FoodOffer[] = [
  {
    id: 1,
    name: 'Traditional Rice & Curry Combo',
    description: 'Steamed rice with 3 vegetable curries, 1 meat curry (chicken/beef/fish), papadum, and sambol',
    price: 1200,
    originalPrice: 1500,
    image: '/images/rice-curry.jpg',
    isVegetarian: false,
    isSpicy: true,
    rating: 4.8,
    prepTime: '15-20 mins'
  },
  {
    id: 2,
    name: 'Vegetarian Feast',
    description: 'Rice with 5 vegetable curries, dhal, coconut sambol, and fried eggplant',
    price: 950,
    originalPrice: 1100,
    image: '/images/vegetarian-feast.jpg',
    isVegetarian: true,
    isSpicy: false,
    isNew: true,
    rating: 4.6,
    prepTime: '10-15 mins'
  },
  {
    id: 3,
    name: 'Kottu Roti Special',
    description: 'Chopped roti with vegetables, egg, and your choice of chicken/beef/seafood, served with gravy',
    price: 1300,
    originalPrice: 1600,
    image: '/images/kottu-roti.jpg',
    isVegetarian: false,
    isSpicy: true,
    rating: 4.9,
    prepTime: '20-25 mins'
  },
  {
    id: 4,
    name: 'Hoppers & Curry Set',
    description: '3 plain hoppers, 2 egg hoppers with chicken or fish curry and lunu miris',
    price: 1100,
    originalPrice: 1350,
    image: '/images/hoppers.jpg',
    isVegetarian: false,
    isSpicy: true,
    rating: 4.7,
    prepTime: '15 mins'
  },
  {
    id: 5,
    name: 'Lamprais (Dutch-influenced Bundle)',
    description: 'Rice cooked in stock with meat, wrapped in banana leaf with frikkadels, ash plantain, and seeni sambol',
    price: 1800,
    originalPrice: 2200,
    image: '/images/lamprais.jpg',
    isVegetarian: false,
    isSpicy: true,
    isNew: true,
    rating: 4.9,
    prepTime: '25-30 mins'
  },
  {
    id: 6,
    name: 'String Hopper & Curry Combo',
    description: 'Fresh string hoppers with dhal, potato curry, and your choice of chicken or fish curry',
    price: 1000,
    originalPrice: 1250,
    image: '/images/string-hoppers.jpg',
    isVegetarian: false,
    isSpicy: false,
    rating: 4.5,
    prepTime: '10 mins'
  }
]

export const restaurantInfo = {
  name: 'Authentic Sri Lankan Eatery',
  contact: '+94 76 123 4567',
  email: 'info@srilankanfood.lk',
  hours: 'Open daily from 11:00 AM to 10:00 PM',
  address: '123 Galle Road, Colombo 03, Sri Lanka',
  specialNote: 'All our combo meals come with a complimentary serving of traditional Sri Lankan dessert (Watalappan or Kavum) and a cup of Ceylon tea. These offers are valid until the end of this month.'
}