import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="https://hotels.ng" className="flex items-center gap-1">
          <span className="text-2xl font-extrabold text-red-600 tracking-tight">Hotels</span>
          <span className="text-2xl font-extrabold text-gray-800 tracking-tight">.ng</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
          <a href="https://hotels.ng/hotels-in-lagos" className="hover:text-red-600 transition-colors cursor-pointer">Lagos</a>
          <a href="https://hotels.ng/hotels-in-abuja" className="hover:text-red-600 transition-colors cursor-pointer">Abuja</a>
          <a href="https://hotels.ng/hotels-in-rivers/port-harcourt" className="hover:text-red-600 transition-colors cursor-pointer">Port Harcourt</a>
          <a href="tel:+2348144084721" className="hover:text-red-600 transition-colors cursor-pointer">+234 814 408 4721</a>
          <a href="https://hotels.ng/signin" className="hover:text-red-600 transition-colors cursor-pointer">Sign In</a>
          

        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 flex flex-col gap-3 text-sm font-medium text-gray-700">
          <a href="https://hotels.ng/hotels-in-lagos" className="hover:text-red-600">Lagos</a>
          <a href="https://hotels.ng/hotels-in-abuja" className="hover:text-red-600">Abuja</a>
          <a href="https://hotels.ng/hotels-in-rivers/port-harcourt" className="hover:text-red-600">Port Harcourt</a>
          <a href="tel:+2348144084721" className="hover:text-red-600">+234 814 408 4721</a>
          <a href="https://hotels.ng/signin" className="hover:text-red-600">Sign In</a>
          <a href="https://hotels.ng/signup" className="bg-red-600 text-white px-4 py-2 rounded text-center hover:bg-red-700">Create Account</a>
        </div>
      )}
    </nav>
  );
}