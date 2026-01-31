
import React from 'react';

const Pricing: React.FC = () => {
  const prices = [
    { service: 'Simple Blouse (No Lining)', price: '₹250' },
    { service: 'Lining Blouse', price: '₹450' },
    { service: 'Designer Blouse', price: 'From ₹800' },
    { service: 'Bridal Work Blouse', price: 'From ₹2500' },
    { service: 'Churidar Stitching (Simple)', price: '₹600' },
    { service: 'Designer Salwar Set', price: 'From ₹900' },
    { service: 'Kids Frock / Pattu Pavadai', price: 'From ₹500' },
  ];

  return (
    <div className="container mx-auto px-4 md:px-8">
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-lg overflow-hidden border border-gold/20">
        <div className="bg-maroon text-white p-10 text-center">
          <h3 className="text-4xl font-serif font-bold mb-2">Service Estimates</h3>
          <p className="text-gold tracking-widest uppercase text-sm font-bold italic">Tailored for your budget</p>
        </div>
        
        <div className="p-8 md:p-12">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-cream">
                <th className="py-4 text-maroon font-bold uppercase tracking-wider text-sm">Service Type</th>
                <th className="py-4 text-maroon font-bold uppercase tracking-wider text-sm text-right">Starting At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream">
              {prices.map((item, idx) => (
                <tr key={idx} className="group hover:bg-cream transition-colors duration-200">
                  <td className="py-5 text-gray-700 font-medium group-hover:text-maroon">{item.service}</td>
                  <td className="py-5 text-right font-bold text-maroon">{item.price}*</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="mt-8 text-center">
            <p className="text-xs text-gray-400 italic mb-6">
              *Prices are indicative and may vary based on complexity, design patterns, and urgency. 
              Extra charges for piping, cups, canvas, and heavy Aari work.
            </p>
            <a href="#contact" className="inline-block px-8 py-3 bg-maroon text-white font-bold hover:bg-gold transition-colors duration-300">
              Get Exact Quote
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
