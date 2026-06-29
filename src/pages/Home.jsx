import React from 'react';
import HeroSection from '../sections/home/HeroSection';
import AboutSection from '../sections/home/AboutSection';
import ProgramSection from '../sections/home/ProgramSection';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <AboutSection />
      <ProgramSection />
    </div>
  );
}
