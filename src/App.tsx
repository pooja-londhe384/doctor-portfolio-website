import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { SpecializationsSection } from './components/SpecializationsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { useScrollReveal } from './hooks/useScrollReveal';

const SECTION_IDS = [
  'home',
  'about',
  'specializations',
  'services',
  'experience',
  'appointment',
  'testimonials',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedConsultationType, setSelectedConsultationType] =
    useState('General Medicine');

  useScrollReveal();

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0 || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white text-navy-900">
      <Navbar activeSection={activeSection} />
      <main>
        <HeroSection />
        <AboutSection />
        <SpecializationsSection
          onSelectConsultation={setSelectedConsultationType}
        />
        <ServicesSection onSelectConsultation={setSelectedConsultationType} />
        <ExperienceSection />
        <AppointmentSection
          selectedConsultationType={selectedConsultationType}
          onChangeConsultationType={setSelectedConsultationType}
        />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
