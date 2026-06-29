import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      <Navbar />

      {/* Main Content (Outlet for react-router) */}
      <main className="flex-grow w-full max-w-6xl mx-auto px-4 pt-6 pb-12">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
