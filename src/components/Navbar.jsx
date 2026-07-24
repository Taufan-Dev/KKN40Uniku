import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <header className="fixed w-full top-0 z-50 bg-white/70 backdrop-blur-xl shadow-sm border-b border-brand-100/50 transition-all duration-300">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-brand-700 tracking-tight">
          KKN 40 <span className="text-gray-800">Uniku</span>
        </Link>
        <nav className="space-x-8 hidden md:flex">
          <Link to="/" className={`font-medium transition-colors ${isActive('/') ? 'text-brand-600' : 'text-gray-500 hover:text-brand-600'}`}>Home</Link>
          <Link to="/anggota" className={`font-medium transition-colors ${isActive('/anggota') ? 'text-brand-600' : 'text-gray-500 hover:text-brand-600'}`}>Anggota</Link>
          <Link to="/proker" className={`font-medium transition-colors ${isActive('/proker') ? 'text-brand-600' : 'text-gray-500 hover:text-brand-600'}`}>Proker</Link>
          <Link to="/galeri" className={`font-medium transition-colors ${isActive('/galeri') ? 'text-brand-600' : 'text-gray-500 hover:text-brand-600'}`}>Galeri</Link>
        </nav>
        {/* Mobile Menu Button - untuk tampilan HP */}
        <button className="md:hidden text-gray-600 hover:text-brand-600 transition">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
