"use client";

import HeroSection from "./components/Hero";
import WhyChooseUs from "./components/WhyChooseUs";
import ServicesSection from "./components/Services";
import PortfolioSection from "./components/Portfolio";
import TestimonialsSection from "./components/Testimonials";
import ContactSection from "./components/Contact";
import Navbar from "./components/Nvabar";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <WhyChooseUs />
      <ServicesSection />
      <PortfolioSection />
      <TestimonialsSection />
      <ContactSection />

      <Footer />
    </main>
  );
}
