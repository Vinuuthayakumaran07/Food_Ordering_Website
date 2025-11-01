"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { FiShoppingCart, FiUser, FiLogOut, FiSearch, FiPhone, FiMenu, FiX } from "react-icons/fi";
import LoginModal from "@/app/components/LoginModal";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartItems, setCartItems] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Check auth status and cart on component mount
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    setIsLoggedIn(!!token);
    
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(cart.reduce((total: number, item: any) => total + item.quantity, 0));

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    setIsLoggedIn(false);
    router.push("/");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setIsLoginModalOpen(false);
  };

  // Check if a nav link is active
  const isActive = (href: string) => {
    // For root path
    if (href === "/") {
      return pathname === href;
    }
    // For other paths, check if pathname starts with href
    return pathname.startsWith(href);
  };

  // Navigation links data
  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/foodmenu", label: "Food Menu" },
    { href: "/special-offers", label: "Special Offers" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" }
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-lg' : 'bg-white'}`}>
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <span className="text-2xl font-bold">
                <span className="text-orange-600">Gourmet</span>
                <span className="text-gray-800 group-hover:text-orange-700 transition-colors duration-300">Eats</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {navLinks.map((link) => (
                <Link 
                  href={link.href} 
                  key={link.href}
                  className={`relative px-1 py-2 text-gray-700 hover:text-orange-600 transition-colors duration-300 ${
                    isActive(link.href) ? 'text-orange-600' : ''
                  }`}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span className="absolute left-0 bottom-0 w-full h-0.5 bg-orange-600 rounded-full"></span>
                  )}
                </Link>
              ))}
              
              {/* Search Bar */}
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Search dishes..."
                  className="py-1 px-3 pr-8 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-300 text-sm w-40 lg:w-52"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-orange-600">
                  <FiSearch className="h-4 w-4" />
                </button>
              </form>

              {/* Cart with badge */}
              <Link 
                href="/cart" 
                className="relative text-gray-700 hover:text-orange-600 transition duration-300 px-1 py-2"
              >
                <FiShoppingCart className="h-5 w-5" />
                {cartItems > 0 && (
                  <span className="absolute -top-1 right-0 bg-orange-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItems}
                  </span>
                )}
                {isActive("/cart") && (
                  <span className="absolute left-0 bottom-0 w-full h-0.5 bg-orange-600 rounded-full"></span>
                )}
              </Link>

              {/* Conditional render login/logout */}
              {isLoggedIn ? (
                <div className="flex items-center space-x-4">
                  <Link 
                    href="/profile" 
                    className="flex items-center text-gray-700 hover:text-orange-600 transition duration-300 px-1 py-2 relative"
                  >
                    <FiUser className="h-5 w-5 mr-1" />
                    <span className="hidden lg:inline">Profile</span>
                    {isActive("/profile") && (
                      <span className="absolute left-0 bottom-0 w-full h-0.5 bg-orange-600 rounded-full"></span>
                    )}
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="flex items-center text-gray-700 hover:text-orange-600 transition duration-300 px-1 py-2"
                  >
                    <FiLogOut className="h-5 w-5 mr-1" />
                    <span className="hidden lg:inline">Logout</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition duration-300"
                >
                  Login
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-4">
              <Link href="/cart" className="relative text-gray-700 px-1 py-2">
                <FiShoppingCart className="h-5 w-5" />
                {cartItems > 0 && (
                  <span className="absolute -top-1 right-0 bg-orange-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItems}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 focus:outline-none px-1 py-2"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <FiX className="h-6 w-6" />
                ) : (
                  <FiMenu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-2 pb-3 space-y-2 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg mx-2">
              <form onSubmit={handleSearch} className="relative px-3 pt-2">
                <input
                  type="text"
                  placeholder="Search dishes..."
                  className="w-full py-2 px-3 pr-8 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-300 text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-orange-600">
                  <FiSearch className="h-4 w-4" />
                </button>
              </form>

              {navLinks.map((link) => (
                <Link
                  href={link.href}
                  key={link.href}
                  className={`block px-3 py-2 relative ${
                    isActive(link.href) ? 'text-orange-600' : 'text-gray-700'
                  } hover:bg-orange-50 rounded transition duration-300`}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span className="absolute left-3 bottom-2 w-1/2 h-0.5 bg-orange-600 rounded-full"></span>
                  )}
                </Link>
              ))}
              
              <div className="border-t border-gray-200 pt-2 mt-2">
                {isLoggedIn ? (
                  <>
                    <Link
                      href="/profile"
                      className={`flex items-center px-3 py-2 relative ${
                        isActive("/profile") ? 'text-orange-600' : 'text-gray-700'
                      } hover:bg-orange-50 rounded transition duration-300`}
                    >
                      <FiUser className="h-5 w-5 mr-2" />
                      Profile
                      {isActive("/profile") && (
                        <span className="absolute left-3 bottom-2 w-1/2 h-0.5 bg-orange-600 rounded-full"></span>
                      )}
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center px-3 py-2 text-gray-700 hover:bg-orange-50 rounded transition duration-300"
                    >
                      <FiLogOut className="h-5 w-5 mr-2" />
                      Logout
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setIsLoginModalOpen(true)}
                    className="block w-full text-center px-3 py-2 bg-orange-600 text-white rounded-lg transition duration-300"
                  >
                    Login
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Login Modal */}
      {isLoginModalOpen && (
        <LoginModal 
          isOpen={isLoginModalOpen} 
          onClose={() => setIsLoginModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
}