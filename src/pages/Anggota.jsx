import React from 'react';
import PageHeader from '../components/PageHeader';
import AnggotaGrid from '../sections/anggota/AnggotaGrid';

export default function Anggota() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-24">
      <PageHeader 
        title="Profil Anggota" 
        description="Mengenal lebih dekat tim KKN 40 Uniku yang penuh semangat." 
      />
      <AnggotaGrid />
    </div>
  );
}
