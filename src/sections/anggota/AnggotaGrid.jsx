import React from 'react';

export default function AnggotaGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="bg-white rounded-3xl p-6 text-center border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:-translate-y-2 transition-transform">
          <div className="w-24 h-24 mx-auto bg-gray-200 rounded-full mb-4"></div>
          <h3 className="text-lg font-bold text-gray-900">Nama Anggota {i}</h3>
          <p className="text-brand-600 font-medium text-sm">Divisi Acara</p>
        </div>
      ))}
    </div>
  );
}
