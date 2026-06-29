import React from 'react';

export default function PageHeader({ title, description }) {
  return (
    <div className="py-16 md:py-24 text-center bg-gradient-to-b from-brand-50 to-white rounded-3xl mb-12 border border-brand-100/50">
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">{title}</h1>
      <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4 leading-relaxed">{description}</p>
    </div>
  );
}
