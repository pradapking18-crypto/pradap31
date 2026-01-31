
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIStyleAssistant from './components/AIStyleAssistant';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <section id="home">
          <Hero />
        </section>
        
        <section id="about" className="py-20 bg-white">
          <About />
        </section>

        <section id="services" className="py-20 bg-cream">
          <Services />
        </section>

        <section id="ai-assistant" className="py-20 bg-gray-50">
          <AIStyleAssistant />
        </section>

        <section id="gallery" className="py-20 bg-white">
          <Gallery />
        </section>

        <section id="pricing" className="py-20 bg-cream">
          <Pricing />
        </section>

        <section id="contact" className="py-20 bg-white">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
