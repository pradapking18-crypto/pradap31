
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1558584673-c834fb1bb3a1?auto=format&fit=crop&q=80&w=1920')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover'
        }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-maroon/20 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="inline-block px-4 py-1 mb-6 border border-gold text-gold font-semibold tracking-widest text-xs uppercase animate-pulse">
          34 Years of Tailoring Experience
        </div>
        
        <h1 className="text-5xl md:text-8xl text-white font-bold font-serif mb-6 leading-tight">
          Welcome to <br />
          <span className="text-gold">Pradap Tailoring</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-200 font-light mb-10 max-w-2xl mx-auto italic">
          "Expert Tailoring with Perfect Fit & Elegant Design"
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#services" 
            className="px-10 py-4 bg-maroon text-white font-semibold hover:bg-maroon/90 transition-all transform hover:-translate-y-1 w-full sm:w-auto shadow-lg"
          >
            View Services
          </a>
          <a 
            href="#contact" 
            className="px-10 py-4 border-2 border-white text-white font-semibold hover:bg-white hover:text-maroon transition-all transform hover:-translate-y-1 w-full sm:w-auto shadow-lg"
          >
            Contact Us
          </a>
        </div>

        <div className="mt-16 text-gold font-serif text-lg tracking-widest uppercase">
          Specialist in Bridal Blouse Stitching
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-white opacity-60 hover:opacity-100">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default Hero;
