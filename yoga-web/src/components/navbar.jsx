import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <div className="flex items-center">
            <Link
              to="/"
              className="text-3xl font-light tracking-wide text-black"
              style={{ fontFamily: "Playfair Display" }}
            >
              Aishvaryam
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-black font-medium hover:text-gray-600">Home</Link>
            <Link to="/about" className="text-black font-medium hover:text-gray-600">About</Link>
            <Link to="/program" className="text-black font-medium hover:text-gray-600">Program</Link>
            <Link to="/price" className="text-black font-medium hover:text-gray-600">Pricing</Link>
            <Link to="/contact" className="text-black font-medium hover:text-gray-600">Contact</Link>
          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden text-black text-3xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-lg">
          <Link to="/" onClick={() => setOpen(false)} className="block px-4 py-3 text-black hover:bg-gray-100">Home</Link>
          <Link to="/about" onClick={() => setOpen(false)} className="block px-4 py-3 text-black hover:bg-gray-100">About</Link>
          <Link to="/program" onClick={() => setOpen(false)} className="block px-4 py-3 text-black hover:bg-gray-100">Program</Link>
          <Link to="/price" onClick={() => setOpen(false)} className="block px-4 py-3 text-black hover:bg-gray-100">Pricing</Link>
          <Link to="/contact" onClick={() => setOpen(false)} className="block px-4 py-3 text-black hover:bg-gray-100">Contact</Link>
        </div>
      )}
    </nav>
  );
}
