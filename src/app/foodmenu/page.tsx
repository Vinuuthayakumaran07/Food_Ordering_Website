"use client";

import React, { useState } from "react";
import Image from "next/image";
import { menuCategories } from "@/app/data/foodmenu";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  isVegetarian: boolean;
  isChefSpecial?: boolean;
  isSpicy?: boolean;
  isGlutenFree?: boolean;
}

interface MenuCategory {
  name: string;
  items: MenuItem[];
  description?: string;
}

const FoodMenu = () => {
  const [activeCategory, setActiveCategory] = useState<string>(menuCategories[0].name);
  const [isVegetarian, setIsVegetarian] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const filteredCategories: MenuCategory[] = menuCategories
    .map((category) => ({
      ...category,
      items: isVegetarian
        ? category.items.filter(
            (item) =>
              item.isVegetarian ||
              item.name.toLowerCase().includes("vegetable") ||
              item.name.toLowerCase().includes("salad") ||
              item.name.toLowerCase().includes("mushroom") ||
              item.name.toLowerCase().includes("veg")
          )
        : category.items,
    }))
    .filter((category) => category.items.length > 0);

  const currentCategory = filteredCategories.find((cat) => cat.name === activeCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <div className="relative h-64 md:h-96 w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/30 z-10" />
        <Image
          src="/restaurant-banner.jpg"
          alt="Restaurant Dining Experience"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">Our Menu</h1>
          <p className="text-lg text-white/90 max-w-2xl">
            Fresh ingredients, authentic flavors crafted with love
          </p>
        </div>
      </div>

      {/* Sticky Filter Bar */}
      <div className="bg-white sticky top-0 z-30 shadow-md border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center py-4">
            <h2 className="text-xl font-semibold text-gray-800 mb-3 md:mb-0">
              {currentCategory?.name || "Menu"}
            </h2>

            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <span className="mr-2 text-sm text-gray-700">Vegetarian Only</span>
                <button
                  onClick={() => setIsVegetarian(!isVegetarian)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    isVegetarian ? "bg-green-500" : "bg-gray-300"
                  }`}
                  aria-checked={isVegetarian}
                  role="switch"
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      isVegetarian ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="container mx-auto px-4 py-10 flex flex-col lg:flex-row gap-8">
        {/* Sidebar Category List */}
        {!selectedItem && (
          <div className="w-full lg:w-1/4 bg-white border rounded-lg shadow-sm p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Categories</h3>
            <ul className="space-y-3">
              {filteredCategories.map((category) => (
                <li key={category.name}>
                  <button
                    onClick={() => setActiveCategory(category.name)}
                    className={`w-full flex justify-between items-center px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeCategory === category.name
                        ? "bg-amber-100 text-amber-700"
                        : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    <span>{category.name}</span>
                    <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                      {category.items.length}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Right Pane - Menu or Details */}
        <div className={`${selectedItem ? "w-full" : "w-full lg:w-3/4"}`}>
          {selectedItem ? (
            <div className="bg-white rounded-xl border shadow p-6">
              <button
                onClick={() => setSelectedItem(null)}
                className="mb-4 text-amber-600 hover:text-amber-700 flex items-center text-sm"
              >
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to menu
              </button>

              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-3xl font-bold text-gray-800">{selectedItem.name}</h3>
                  <span className="text-2xl font-semibold text-amber-600">{selectedItem.price}</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedItem.isVegetarian && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                      Vegetarian
                    </span>
                  )}
                  {selectedItem.isChefSpecial && (
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      Chef's Special
                    </span>
                  )}
                  {selectedItem.isSpicy && (
                    <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">
                      Spicy
                    </span>
                  )}
                  {selectedItem.isGlutenFree && (
                    <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">
                      Gluten Free
                    </span>
                  )}
                </div>

                <p className="text-gray-600 pb-4 border-b">{selectedItem.description}</p>

                <div className="space-y-3 pt-4">
                  <button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-medium transition">
                    Add to Order
                  </button>
                  <button className="w-full border border-amber-600 text-amber-600 hover:bg-amber-50 py-3 rounded-lg font-medium transition">
                    Ask About Modifications
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {currentCategory?.description && (
                <p className="text-gray-600 mb-4">{currentCategory.description}</p>
              )}

              <ul className="grid md:grid-cols-2 gap-6">
                {currentCategory?.items.map((item) => (
                  <li
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className="bg-white p-5 rounded-xl border hover:border-amber-400 cursor-pointer transition-shadow hover:shadow-md"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-gray-800 text-lg">{item.name}</h4>
                        <p className="text-gray-600 mt-2 text-sm">{item.description}</p>
                        <div className="mt-3 flex gap-2 flex-wrap">
                          {item.isVegetarian && (
                            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                              Veg
                            </span>
                          )}
                          {item.isChefSpecial && (
                            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                              Chef's Pick
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="text-lg font-bold text-amber-600 whitespace-nowrap ml-4">
                        {item.price}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-gray-100 border-t mt-16 py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">Have questions?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            We're happy to help with any dietary preferences or ingredient details!
          </p>
          <button
            className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition"
            onClick={() => window.location.href = "/contact"}
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodMenu;
