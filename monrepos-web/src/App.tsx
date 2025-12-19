import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CollectionsSection } from './components/CollectionsSection';
import { ProcessSection } from './components/ProcessSection';
import { SustainabilitySection } from './components/SustainabilitySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  const [language, setLanguage] = useState<'en' | 'es'>('en');

  return (
    <div className="min-h-screen">
      <Navbar language={language} onLanguageChange={setLanguage} />
      <HeroSection language={language} />
      <AboutSection language={language} />
      <CollectionsSection language={language} />
      <ProcessSection language={language} />
      <SustainabilitySection language={language} />
      <ContactSection language={language} />
      <Footer language={language} />
      <WhatsAppButton language={language} />
    </div>
  );
}
