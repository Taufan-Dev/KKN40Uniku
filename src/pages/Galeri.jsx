import React from 'react';
import PageHeader from '../components/PageHeader';
import GaleriGrid from '../sections/galeri/GaleriGrid';

export default function Galeri() {
  return (
    <div className="py-6">
      <PageHeader 
        title="Galeri Kegiatan" 
        description="Kumpulan momen dan kenangan berharga selama masa pengabdian." 
      />
      <GaleriGrid />
    </div>
  );
}
