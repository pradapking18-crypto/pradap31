
import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! Pradap Tailoring will contact you shortly.');
  };

  return (
    <div className="container mx-auto px-4 md:px-8">
      <div className="text-center mb-16">
        <h2 className="text-maroon text-sm font-bold tracking-[0.3em] uppercase mb-4">Connect With Us</h2>
        <h3 className="text-4xl md:text-5xl font-serif font-bold">Let's Craft Your Perfect Fit</h3>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-1/2">
          <div className="bg-cream p-10 rounded-lg border border-maroon/10 h-full">
            <h4 className="text-2xl font-serif font-bold mb-8">Contact Information</h4>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-maroon p-3 rounded-full text-white shadow-lg">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Phone Numbers</p>
                  <p className="text-lg font-bold text-gray-900">+91 99434 23165</p>
                  <p className="text-lg font-bold text-gray-900">+91 93607 08162</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-maroon p-3 rounded-full text-white shadow-lg">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Our Location</p>
                  <p className="text-lg font-bold text-gray-900 leading-relaxed">
                    14 Captain Marius Xavier Street, Puducherry 605001, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-maroon p-3 rounded-full text-white shadow-lg">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Email Address</p>
                  <p className="text-lg font-bold text-gray-900">babubabupdy@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h5 className="font-serif font-bold text-xl mb-4">Store Hours</h5>
              <div className="flex justify-between text-gray-600 border-b border-gray-200 py-2">
                <span>Mon - Sat</span>
                <span>10:30 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between text-gray-600 py-2">
                <span>Sunday</span>
                <span>Closed</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2">
          <form onSubmit={handleSubmit} className="bg-white p-10 rounded-lg shadow-xl border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:border-gold focus:outline-none transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:border-gold focus:outline-none transition-colors"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
            </div>
            <div className="mb-8">
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Your Message</label>
              <textarea 
                rows={5}
                required
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:border-gold focus:outline-none transition-colors"
                placeholder="I am interested in bridal blouse stitching..."
              ></textarea>
            </div>
            <button 
              type="submit"
              className="w-full bg-maroon text-white font-bold py-4 rounded hover:bg-gold transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <Send size={18} />
              Send Inquiry
            </button>
          </form>
        </div>
      </div>

      <div className="mt-20 h-[400px] w-full grayscale contrast-125 opacity-80 hover:grayscale-0 transition-all duration-700 rounded-lg overflow-hidden shadow-inner">
        <iframe 
          title="Pradap Tailoring Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62456.8122650059!2d79.77853110996841!3d11.947253573210156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5361ab8e49cf3f%3A0x111c451daef8b082!2sPuducherry%2C%20India!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
