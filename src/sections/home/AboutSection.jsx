import React from 'react';

export default function AboutSection() {
  return (
    <section className="py-16">
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 flex flex-col md:flex-row gap-12 items-center">
        <div className="w-full md:w-1/2">
          {/* Placeholder Foto Kelompok */}
          <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden relative shadow-inner">
            <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
              <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              <span className="font-medium">Foto Kelompok KKN</span>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 space-y-6">
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Siapa Kami?</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Kami adalah mahasiswa Universitas Kuningan yang tergabung dalam kelompok 40. Kami ditempatkan di desa tercinta ini untuk menjalankan misi pengabdian, berbagi ilmu, dan belajar langsung dari kehidupan masyarakat sekitar.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-100">
            <div className="border-l-4 border-brand-500 pl-5">
              <h3 className="text-3xl font-black text-gray-900">30+</h3>
              <p className="text-sm font-medium text-gray-500 mt-1 uppercase tracking-wider">Hari Mengabdi</p>
            </div>
            <div className="border-l-4 border-brand-500 pl-5">
              <h3 className="text-3xl font-black text-gray-900">5</h3>
              <p className="text-sm font-medium text-gray-500 mt-1 uppercase tracking-wider">Program Unggulan</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
