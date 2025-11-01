import Image from 'next/image';
import React from 'react';

const AboutSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 relative inline-block">
            <span className="absolute -bottom-2 left-0 right-0 h-1 bg-amber-400"></span>
            Our Story
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A culinary journey that began with passion and tradition
          </p>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Image Section */}
          <div className="lg:w-1/2 relative">
            <div className="rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/food/about.jpeg"
                alt="Our restaurant interior"
                width={800}
                height={600}
                className="w-full h-100 object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-4 shadow-lg rounded-lg hidden lg:block">
              <div className="text-amber-600 text-5xl font-serif">15+</div>
              <div className="text-gray-800 font-medium">Years of Experience</div>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:w-1/2">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Authentic Indian Flavors Since 2008
            </h3>
            <p className="text-gray-600 mb-6">
              Founded in 2008 by Chef Rajesh, our restaurant brings the authentic 
              flavors of Indian cuisine to Colombo. What began as a small family 
              eatery has grown into a leading Indian culinary destination, thanks to our 
              commitment to traditional recipes and bold spices.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                {
                  title: "Authentic Spices",
                  description: "We import premium spices directly from India"
                },
                {
                  title: "Traditional Recipes",
                  description: "Generations-old recipes prepared with care"
                },
                {
                  title: "Tandoor Specialties",
                  description: "Piping hot naan straight from our clay oven"
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="text-amber-500 mr-3 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{item.title}</h4>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-300">
              Meet Our Chefs
            </button>
          </div>
        </div>

        {/* Testimonial Section with Background Image */}
        <div className="mt-24 relative rounded-xl overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <Image
              src="/images/food/about2.jpeg" // Replace with your Indian restaurant image
              alt="Indian restaurant interior"
              fill
              className="object-cover"
              quality={100}
            />
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
          
          {/* Testimonial Content */}
          <div className="relative z-10 p-8 md:p-12 lg:p-16">
            <div className="max-w-4xl mx-auto text-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-amber-400 mx-auto mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p className="text-xl md:text-2xl italic text-white mb-6">
                "Looking for a spicy North Indian virachlo or piping hot naan straight from the tandoor oven? 
                Our restaurant offers a variety of authentic Indian dishes representing regional flavors. hi its vinu"
              </p>
              <div className="font-semibold text-amber-300">- Food Critic Magazine</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;