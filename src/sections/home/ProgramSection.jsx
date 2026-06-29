import React from 'react';
import Button from '../../components/Button';
import { Link } from 'react-router-dom';

export default function ProgramSection() {
  const programs = [
    { title: 'Pendidikan', desc: 'Membantu proses belajar mengajar anak-anak desa melalui bimbingan belajar.' },
    { title: 'Ekonomi & UMKM', desc: 'Digitalisasi pemasaran produk lokal warga agar dikenal lebih luas.' },
    { title: 'Lingkungan', desc: 'Edukasi pengelolaan sampah dan gotong royong penghijauan.' }
  ];

  return (
    <section className="py-20">
      <div className="text-center mb-14">
        <h2 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight">Fokus Program Kerja</h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">Kami merancang berbagai program kerja yang disesuaikan dengan kebutuhan nyata dan potensi masyarakat desa.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {programs.map((item, idx) => (
          <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="w-14 h-14 bg-brand-50 rounded-2xl mb-6 flex items-center justify-center text-brand-600 font-bold text-2xl group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
              {idx + 1}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
            <p className="text-gray-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-14 text-center">
        <Link to="/proker">
          <Button variant="secondary" className="mx-auto">Lihat Seluruh Proker</Button>
        </Link>
      </div>
    </section>
  );
}
