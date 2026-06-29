import React from 'react';

export default function ProkerList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Placeholder content until we connect JSON */}
      <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-lg transition-shadow">
        <span className="px-4 py-1.5 bg-brand-100 text-brand-700 text-xs font-bold rounded-full uppercase tracking-wider">Selesai</span>
        <h3 className="text-2xl font-bold mt-5 mb-3 text-gray-900">Sosialisasi Digital Marketing</h3>
        <p className="text-gray-600 mb-6">Pelatihan penggunaan sosial media untuk pemasaran UMKM lokal di balai desa.</p>
        
        <div className="flex gap-2">
          <div className="w-full h-32 bg-gray-100 rounded-xl"></div>
          <div className="w-full h-32 bg-gray-100 rounded-xl"></div>
        </div>
      </div>
    </div>
  );
}
