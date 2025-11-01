"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const heroImages = [
  "/images/food/home1.jpg",
  "/images/food/home2.jpg",
  "/images/food/home3.jpg",
  "/images/food/home4.jpg",
];

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    // Auto-rotate images every 5 seconds
    const interval = setInterval(() => {
      setFade(true);
      setTimeout(() => {
        setCurrentImageIndex((prevIndex) => 
          (prevIndex + 1) % heroImages.length
        );
        setFade(false);
      }, 500); // Half of the transition duration
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[500px] md:h-[600px] lg:h-[500px] w-full overflow-hidden">
      {/* Background Images with fade transition */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <div 
            key={image}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
          >
            <Image
              src={image}
              alt="Beautiful restaurant interior"
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
        <div className="max-w-4xl mx-auto">

          {/* Main Heading with fade-up animation */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-up animate-once animate-duration-1000 animate-delay-200">
            Discover & Experience Local Culinary Excellence
          </h1>

          {/* Subheading with fade-up animation */}
          <p className="text-lg md:text-xl text-gray-100 mb-8 max-w-2xl mx-auto animate-fade-up animate-once animate-duration-1000 animate-delay-300">
            Browse menus, reserve tables, and pre-order from the best restaurants in town
          </p>

          {/* CTA Buttons with fade-up animation */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up animate-once animate-duration-1000 animate-delay-400">
            <Link
              href="/restaurants"
              className="bg-orange-600 hover:bg-orange-700 text-white px-6 sm:px-8 py-3 rounded-full font-medium transition duration-300 flex items-center justify-center"
            >
              Browse Restaurants
              <svg
                className="ml-2 -mr-1 w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
            <Link
              href="/reservations"
              className="bg-white/10 hover:bg-white/20 text-white px-6 sm:px-8 py-3 rounded-full font-medium transition duration-300 border border-white/20 flex items-center justify-center"
            >
              Make a Reservation
            </Link>
          </div>

        
        </div>
      </div>

      {/* Image indicators */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-10">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setFade(true);
              setTimeout(() => {
                setCurrentImageIndex(index);
                setFade(false);
              }, 500);
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentImageIndex ? 'bg-orange-500 w-6' : 'bg-white/50'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}