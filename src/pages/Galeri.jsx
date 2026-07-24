import React from 'react';
import PageHeader from '../components/PageHeader';
import GaleriGrid from '../sections/galeri/GaleriGrid';

export default function Galeri() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-24">
      <PageHeader 
        title="Galeri Kegiatan" 
        description="Kumpulan momen dan kenangan berharga selama masa pengabdian." 
      />
      <GaleriGrid />
    </div>
  );
}
