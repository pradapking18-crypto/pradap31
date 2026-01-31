
import React from 'react';
import { Scissors, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Scissors className="w-8 h-8 text-gold" />
              <div>
                <span className="text-2xl font-bold font-serif tracking-wider">PRADAP</span>
                <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-gold -mt-1">Tailoring Studio</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Puducherry's premier destination for custom tailoring. Specializing in bridal wear and elegant ladies' attire for over 34 years.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-gold transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold mb-6 border-b border-gold/30 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-gold transition-colors">Portfolio</a></li>
              <li><a href="#pricing" className="hover:text-gold transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold mb-6 border-b border-gold/30 pb-2 inline-block">Our Services</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#services" className="hover:text-gold transition-colors">Bridal Blouse Stitching</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Designer Aari Work</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Salwar & Churidar</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Kids Ethnic Wear</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Custom Gowns</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold mb-6 border-b border-gold/30 pb-2 inline-block">Contact</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <span className="text-gold font-bold">A:</span>
                <span>Puducherry – 605003, India</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gold font-bold">P:</span>
                <div>
                  <p>+91 99434 23165</p>
                  <p>+91 93607 08162</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gold font-bold">E:</span>
                <span>contact@pradaptailoring.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Pradap Tailoring. All Rights Reserved. Crafted with passion in Puducherry.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
