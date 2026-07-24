import React from 'react';
import PageHeader from '../components/PageHeader';
import ProkerList from '../sections/proker/ProkerList';

export default function Proker() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-24">
      <PageHeader 
        title="Program Kerja" 
        description="Daftar seluruh program kerja yang dirancang untuk memberdayakan masyarakat desa menuju arah yang lebih baik." 
      />
      <ProkerList />
    </div>
  );
}
