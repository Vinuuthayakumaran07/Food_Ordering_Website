import React from 'react'
import Head from 'next/head'
import { specialOffers, restaurantInfo, FoodOffer } from '@/app/data/specialoffers'
import { StarIcon } from '@heroicons/react/20/solid'
import { ClockIcon, MapPinIcon, EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline'

const FoodOfferCard = ({ offer }: { offer: FoodOffer }) => (
  <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col h-full">
    <div className="h-48 bg-indigo-50 overflow-hidden relative">
      <div className="w-full h-full flex items-center justify-center text-indigo-400">
        <span className="absolute inset-0 bg-gradient-to-b from-transparent to-teal-50 opacity-30"></span>
        [Image: {offer.image}]
      </div>
      {offer.isNew && (
        <span className="absolute top-2 right-2 bg-teal-600 text-white text-xs px-2 py-1 rounded-full font-bold">
          NEW
        </span>
      )}
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-bold text-teal-900">{offer.name}</h3>
        <div className="flex space-x-2">
          {offer.isVegetarian && (
            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
              Veg
            </span>
          )}
        </div>
      </div>
      
      <p className="mt-2 text-gray-600 text-sm flex-grow">{offer.description}</p>
      
      {offer.rating && (
        <div className="mt-2 flex items-center">
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon
                key={star}
                className={`h-4 w-4 ${star <= Math.round(offer.rating!) ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <span className="ml-1 text-xs text-gray-500">({offer.rating})</span>
        </div>
      )}
      
      <div className="mt-4 flex items-center justify-between">
        <div>
          <span className="text-2xl font-bold text-indigo-700">LKR {offer.price.toFixed(2)}</span>
          {offer.originalPrice && (
            <span className="ml-2 text-gray-400 text-sm line-through">LKR {offer.originalPrice.toFixed(2)}</span>
          )}
        </div>
        {offer.prepTime && (
          <span className="text-xs text-gray-500 flex items-center">
            <ClockIcon className="h-3 w-3 mr-1" />
            {offer.prepTime}
          </span>
        )}
      </div>
      
      <div className="mt-4 flex justify-between items-center">
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${offer.isSpicy ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
          {offer.isSpicy ? '🔥 Spicy' : '😌 Mild'}
        </span>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors duration-300 text-sm font-medium">
          Add to Order
        </button>
      </div>
    </div>
  </div>
)

const SriLankanFoodOffers = () => {
  return (
    <>
      <Head>
        <title>Sri Lankan Food Special Offers | {restaurantInfo.name}</title>
        <meta name="description" content="Discover our special combo offers on authentic Sri Lankan cuisine. Limited time offers on traditional rice and curry, kottu roti, hoppers and more." />
      </Head>

      <div className="min-h-screen bg-teal-50 flex flex-col">
        {/* Header with proper spacing */}
        <header className="bg-teal-700 text-white py-8 shadow-lg">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Sri Lankan Food Special Offers</h1>
            <p className="text-teal-100 text-lg">{restaurantInfo.name}</p>
          </div>
        </header>

        {/* Main content with proper padding */}
        <main className="flex-grow container mx-auto px-4 py-8">
          <div className="mb-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-teal-900 mb-2">Limited Time Combo Deals</h2>
            <p className="text-teal-700 max-w-2xl mx-auto">
              Enjoy these traditional Sri Lankan meal combinations at special prices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specialOffers.map((offer) => (
              <FoodOfferCard key={offer.id} offer={offer} />
            ))}
          </div>

          <div className="mt-12 bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-lg">
            <h3 className="text-xl font-semibold text-indigo-900 mb-2">Special Note</h3>
            <p className="text-indigo-800">{restaurantInfo.specialNote}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-teal-900 mb-4">About Our Restaurant</h3>
              <p className="text-gray-600 mb-4">
                We specialize in authentic Sri Lankan cuisine, using traditional recipes passed down through generations. 
                All our dishes are prepared with fresh, locally-sourced ingredients.
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-gray-700">
                  <MapPinIcon className="h-5 w-5 mr-2 text-teal-600" />
                  {restaurantInfo.address}
                </div>
                <div className="flex items-center text-gray-700">
                  <PhoneIcon className="h-5 w-5 mr-2 text-teal-600" />
                  {restaurantInfo.contact}
                </div>
                <div className="flex items-center text-gray-700">
                  <EnvelopeIcon className="h-5 w-5 mr-2 text-teal-600" />
                  {restaurantInfo.email}
                </div>
                <div className="flex items-center text-gray-700">
                  <ClockIcon className="h-5 w-5 mr-2 text-teal-600" />
                  {restaurantInfo.hours}
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-teal-900 mb-4">Why Choose Us?</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-teal-100 text-teal-800 p-1 rounded-full mr-3">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-gray-600">100% authentic Sri Lankan flavors</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-teal-100 text-teal-800 p-1 rounded-full mr-3">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-gray-600">Fresh ingredients sourced daily</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-teal-100 text-teal-800 p-1 rounded-full mr-3">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-gray-600">Expert chefs with 20+ years experience</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-teal-100 text-teal-800 p-1 rounded-full mr-3">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-gray-600">Hygienic kitchen and dining area</span>
                </li>
              </ul>
            </div>
          </div>
        </main>

        <footer className="bg-teal-800 text-teal-100 py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-4 md:mb-0">
                <h3 className="text-xl font-bold">{restaurantInfo.name}</h3>
                <p className="text-sm opacity-80 mt-1">{restaurantInfo.address}</p>
              </div>
              <div className="flex space-x-6">
                <a href="#" className="hover:text-white transition-colors">
                  <span className="sr-only">Facebook</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  <span className="sr-only">Instagram</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748 1.15.353.137.882.3 1.857.344 1.023.047 1.351.058 1.807.058h.468c2.456 0 2.784-.011 3.807-.058.975-.045 1.504-.207 1.857-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.047-1.023.058-1.351.058-3.807v-.468c0-2.456-.011-2.784-.058-3.807-.045-.975-.207-1.504-.344-1.857a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-teal-700 text-center text-sm opacity-70">
              <p>© {new Date().getFullYear()} {restaurantInfo.name}. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

export default SriLankanFoodOffers