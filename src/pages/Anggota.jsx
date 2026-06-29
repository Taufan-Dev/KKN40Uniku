import React from 'react';
import PageHeader from '../components/PageHeader';
import AnggotaGrid from '../sections/anggota/AnggotaGrid';

export default function Anggota() {
  return (
    <div className="py-6">
      <PageHeader 
        title="Profil Anggota" 
        description="Mengenal lebih dekat tim KKN 40 Uniku yang penuh semangat." 
      />
      <AnggotaGrid />
    </div>
  );
}
