import React from 'react';

export default function GaleriGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="aspect-square bg-gray-200 rounded-2xl hover:opacity-90 transition-opacity cursor-pointer flex items-center justify-center text-gray-400 font-medium shadow-sm hover:shadow-md">
          Foto Kegiatan {i}
        </div>
      ))}
    </div>
  );
}
