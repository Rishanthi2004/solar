import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection, EnquiryPrefill } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowSolarWorksSection } from './components/HowSolarWorksSection';
import { Navbar } from './components/Navbar';
import { ProductsSection } from './components/ProductsSection';
import { SolutionsSection } from './components/SolutionsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ProductCategory, SolarProduct } from './data/solarData';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill | null>(null);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquireProduct = (product: SolarProduct) => {
    setEnquiryPrefill({
      systemType: product.systemTypeOption,
      message: `Hello, I am interested in ${product.name} (${product.category}). Please share available models, sizing guidance, and pricing.`,
      nonce: Date.now(),
    });
    scrollToContact();
  };

  const handleEnquireSolution = (
    requirementType: string,
    systemType: string,
    message: string
  ) => {
    setEnquiryPrefill({
      requirementType,
      systemType,
      message,
      nonce: Date.now(),
    });
    scrollToContact();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F4F7FA] text-[#162B47]">
        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <ProductsSection
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onEnquireProduct={handleEnquireProduct}
          />
          <SolutionsSection onEnquireSolution={handleEnquireSolution} />
          <HowSolarWorksSection />
          <WhyChooseUsSection />
          <ContactSection prefill={enquiryPrefill} />
        </main>

        <Footer onSelectProductCategory={(cat) => setSelectedCategory(cat)} />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
