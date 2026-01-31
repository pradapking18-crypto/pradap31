
import React from 'react';
import { Award, CheckCircle, Clock, MapPin } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-4 md:px-8">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2 relative">
          <div className="relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1551135049-8a33b5883817?auto=format&fit=crop&q=80&w=800" 
              alt="Tailoring Expertise" 
              className="rounded shadow-2xl grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-maroon p-8 text-white z-20 hidden md:block rounded shadow-xl">
            <p className="text-4xl font-serif font-bold mb-1">34+</p>
            <p className="text-sm uppercase tracking-widest text-gold font-bold">Years Experience</p>
          </div>
          <div className="absolute -top-6 -left-6 w-32 h-32 border-8 border-gold opacity-20 -z-10"></div>
        </div>

        <div className="lg:w-1/2">
          <h2 className="text-maroon text-sm font-bold tracking-[0.3em] uppercase mb-4">Legacy of Excellence</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">Crafting Elegance for Three Decades</h3>
          
          <p className="text-gray-600 mb-8 leading-relaxed text-lg">
            With 34 years of mastery in the art of tailoring, Pradap Tailoring has become a name synonymous with perfection in Puducherry. 
            We specialize in creating bespoke garments that celebrate your unique silhouette, combining traditional craftsmanship with modern design aesthetics.
          </p>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {[
              { icon: <Award className="text-gold" />, text: "Bridal Blouse Specialist" },
              { icon: <CheckCircle className="text-gold" />, text: "Perfect Fitting Guarantee" },
              { icon: <Clock className="text-gold" />, text: "Timely Delivery" },
              { icon: <MapPin className="text-gold" />, text: "Puducherry's Trusted Choice" }
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-3 font-medium text-gray-800">
                {item.icon}
                <span>{item.text}</span>
              </li>
            ))}
          </ul>

          <div className="bg-cream border-l-4 border-maroon p-6 italic text-gray-700">
            "We believe that a perfect dress is not just about the fabric, but about the story of the person wearing it."
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
