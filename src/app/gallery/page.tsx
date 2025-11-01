"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import Head from 'next/head';
import { motion, AnimatePresence } from 'framer-motion';

const RestaurantGallery = () => {
  // Restaurant gallery images data
  const galleryImages = [
    {
      id: 1,
      src: '/images/food/about.jpeg',
      alt: 'Elegant restaurant interior with comfortable seating',
      category: 'interior'
    },
    {
      id: 2,
      src: '/images/food/about.jpeg',
      alt: 'Signature dish presentation',
      category: 'food'
    },
    {
      id: 3,
      src: '/images/food/about.jpeg',
      alt: 'Cozy bar area with premium selection',
      category: 'interior'
    },
    {
      id: 4,
      src: '/images/food/about.jpeg',
      alt: 'Artisanal dessert plating',
      category: 'food'
    },
    {
      id: 5,
      src: '/images/food/about.jpeg',
      alt: 'Professional chef team preparing meals',
      category: 'kitchen'
    },
    {
      id: 6,
      src: '/images/food/about.jpeg',
      alt: 'Private dining area setup',
      category: 'events'
    },
    {
      id: 7,
      src: '/images/food/about.jpeg',
      alt: 'Seasonal special dish',
      category: 'food'
    },
    {
      id: 8,
      src: '/images/food/about.jpeg',
      alt: 'Evening dining atmosphere',
      category: 'interior'
    },
    {
      id: 9,
      src: '/images/food/about.jpeg',
      alt: 'Fresh ingredients preparation',
      category: 'kitchen'
    }
  ];

  // Get unique categories
  const categories = ['all', ...new Set(galleryImages.map(image => image.category))];
  
  // State for active filter and lightbox
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Filter images based on active filter
  const filteredImages = activeFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(image => image.category === activeFilter);

  // Open lightbox
  const openLightbox = (image) => {
    setSelectedImage(image);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden'; // Prevent scrolling when lightbox is open
  };

  // Close lightbox
  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto'; // Re-enable scrolling
  };

  // Navigate between images in lightbox
  const navigateImage = (direction) => {
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
    } else {
      newIndex = currentIndex === filteredImages.length - 1 ? 0 : currentIndex + 1;
    }
    
    setSelectedImage(filteredImages[newIndex]);
  };

  return (
    <>
      <Head>
        <title>Restaurant Gallery | Visual Journey</title>
        <meta name="description" content="Explore our restaurant through beautiful imagery" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Restaurant Gallery</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our restaurant through stunning visuals of our food, interiors, and events.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded-full capitalize transition-all ${
                  activeFilter === category
                    ? 'bg-amber-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Main Gallery Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredImages.map((image) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative aspect-square overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105 cursor-pointer"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    onClick={() => openLightbox(image)}
                    priority={image.id <= 4} // Prioritize loading first few images
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-white text-lg font-semibold block">
                        {image.alt}
                      </span>
                      <span className="text-amber-300 text-sm capitalize">
                        {image.category}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No images found in this category.</p>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button 
              className="absolute top-4 right-4 text-white text-4xl z-50"
              onClick={closeLightbox}
            >
              &times;
            </button>

            <div 
              className="relative max-w-6xl w-full h-full max-h-screen"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative w-full h-full"
              >
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>

              <div className="absolute bottom-8 left-0 right-0 text-center text-white">
                <p className="text-lg">{selectedImage.alt}</p>
              </div>

              {/* Navigation buttons */}
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateImage('prev');
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateImage('next');
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default RestaurantGallery;