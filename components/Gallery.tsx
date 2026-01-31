
import React, { useState } from 'react';

const categories = ['All', 'Bridal Blouses', 'Designer Blouses', 'Churidar', 'Kids Dresses'];

const galleryItems = [
  { id: 1, cat: 'Bridal Blouses', img: 'https://picsum.photos/seed/tailor1/600/800', title: 'Grand Aari Work' },
  { id: 2, cat: 'Designer Blouses', img: 'https://picsum.photos/seed/tailor2/600/600', title: 'Elegant V-Neck' },
  { id: 3, cat: 'Churidar', img: 'https://picsum.photos/seed/tailor3/600/800', title: 'Modern Salwar' },
  { id: 4, cat: 'Kids Dresses', img: 'https://picsum.photos/seed/tailor4/600/700', title: 'Traditional Pattu' },
  { id: 5, cat: 'Bridal Blouses', img: 'https://picsum.photos/seed/tailor5/600/600', title: 'Stone Work Special' },
  { id: 6, cat: 'Churidar', img: 'https://picsum.photos/seed/tailor6/600/800', title: 'Anarkali Flow' },
];

const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredItems = activeFilter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.cat === activeFilter);

  return (
    <div className="container mx-auto px-4 md:px-8">
      <div className="text-center mb-12">
        <h2 className="text-maroon text-sm font-bold tracking-[0.3em] uppercase mb-4">Portfolio</h2>
        <h3 className="text-4xl md:text-5xl font-serif font-bold">Our Masterpieces</h3>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-6 py-2 rounded-full transition-all duration-300 text-sm font-bold ${activeFilter === cat ? 'bg-maroon text-white shadow-lg' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {filteredItems.map(item => (
          <div key={item.id} className="relative group overflow-hidden rounded-lg break-inside-avoid shadow-lg">
            <img 
              src={item.img} 
              alt={item.title} 
              className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-maroon/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-white p-6">
              <span className="text-gold uppercase tracking-widest text-xs font-bold mb-2">{item.cat}</span>
              <h4 className="text-2xl font-serif font-bold">{item.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
