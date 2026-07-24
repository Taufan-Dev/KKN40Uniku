import React from 'react';
import HeroSection from '../sections/home/HeroSection';
import AboutSection from '../sections/home/AboutSection';
import ProgramSection from '../sections/home/ProgramSection';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <div className="max-w-6xl mx-auto px-4 w-full">
        <AboutSection />
        <ProgramSection />
      </div>
    </div>
  );
}
