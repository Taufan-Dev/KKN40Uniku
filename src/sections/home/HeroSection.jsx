import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Button from '../../components/Button';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  const heroRef = useRef(null);

  useEffect(() => {
    // Animasi GSAP saat komponen muncul
    gsap.fromTo(heroRef.current.children, 
      { y: 50, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out" }
    );
  }, []);

  return (
    <section className="relative pt-20 pb-32 flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Efek Latar Belakang Estetik (Glassmorphism / Glow) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full bg-brand-200 rounded-full blur-[100px] opacity-40 -z-10"></div>
      
      <div ref={heroRef} className="max-w-3xl px-4">
        <span className="inline-block py-1.5 px-4 rounded-full bg-brand-100 text-brand-700 font-semibold text-sm mb-6 shadow-sm border border-brand-200">
          ✨ KKN 40 Mengabdi Untuk Negeri
        </span>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
          Bersama Membangun <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-emerald-700">Potensi Desa</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Selamat datang di portal dokumentasi resmi Kuliah Kerja Nyata Kelompok 40 Universitas Kuningan. Kami berdedikasi untuk memberikan dampak positif berkelanjutan.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/proker">
            <Button variant="primary">Lihat Program Kerja</Button>
          </Link>
          <Link to="/galeri">
            <Button variant="outline">Dokumentasi Kegiatan</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
