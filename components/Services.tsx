
import React from 'react';
import { Scissors, Sparkles, UserCheck } from 'lucide-react';

const services = [
  {
    title: "Blouse Stitching",
    subtitle: "Bridal Blouse Specialist",
    description: "Our signature service. From heavy bridal work to elegant daily wear, we ensure every stitch is a masterpiece of precision and style.",
    icon: <Sparkles className="w-10 h-10 mb-4 text-maroon" />,
    features: ["Aari Work", "Designer Backs", "Perfect Fitting"]
  },
  {
    title: "Churidar & Salwar",
    subtitle: "Elegant & Modern Designs",
    description: "Expert stitching for Salwar Kameez, Anarkalis, and Churidars that offer comfort without compromising on sophistication.",
    icon: <Scissors className="w-10 h-10 mb-4 text-maroon" />,
    features: ["Custom Patterning", "Lining Perfection", "Trendy Cuts"]
  },
  {
    title: "Kids Dress Stitching",
    subtitle: "Adorable & Durable",
    description: "Highly skilled in creating beautiful frocks, ethnic wear, and daily outfits for your little ones with soft finishing.",
    icon: <UserCheck className="w-10 h-10 mb-4 text-maroon" />,
    features: ["Skin-friendly Stitching", "Festive Wear", "Comfortable Fit"]
  }
];

const Services: React.FC = () => {
  return (
    <div className="container mx-auto px-4 md:px-8">
      <div className="text-center mb-16">
        <h2 className="text-maroon text-sm font-bold tracking-[0.3em] uppercase mb-4">What We Offer</h2>
        <h3 className="text-4xl md:text-5xl font-serif font-bold">Our Tailoring Services</h3>
        <div className="w-24 h-1 bg-gold mx-auto mt-6"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, idx) => (
          <div key={idx} className="bg-white p-10 rounded-lg shadow-sm hover:shadow-2xl transition-all duration-300 border-b-4 border-transparent hover:border-maroon group">
            {service.icon}
            <h4 className="text-2xl font-serif font-bold mb-1 text-gray-900">{service.title}</h4>
            <p className="text-gold font-semibold text-sm mb-4 uppercase tracking-wider">{service.subtitle}</p>
            <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
            <ul className="space-y-2">
              {service.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-sm font-medium text-gray-500">
                  <div className="w-1 h-1 bg-maroon rounded-full"></div>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
