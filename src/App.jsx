import React from 'react';
import { FaInstagram, FaWhatsapp, FaPhoneAlt, FaEnvelope, FaHeart, FaStar } from 'react-icons/fa';

export default function App() {
  const contacts = [
    { title: "WhatsApp", val: "+91 9029562156", icon: <FaWhatsapp />, color: "text-green-500", link: "https://wa.me/919029562156" },
    { title: "Instagram", val: "@nidsscrochet", icon: <FaInstagram />, color: "text-pink-500", link: "https://instagram.com/nidsscrochet" },
    { title: "Call Us", val: "9029562156", icon: <FaPhoneAlt />, color: "text-blue-500", link: "tel:9029562156" },
    { title: "Email", val: "nidsscrochetbusiness@gmail.com", icon: <FaEnvelope />, color: "text-orange-400", link: "mailto:nidsscrochetbusiness@gmail.com" }
  ];

  return (
    <div className="min-h-screen bg-crochet-bg font-sans">
      
      {/* 1. Main Header */}
      <section className="pt-20 pb-10 text-center">
        <h1 className="text-6xl font-cursive text-crochet-pink mb-4">Contact Us</h1>
        <p className="text-gray-500 text-xl italic font-medium">Handpicked with care, crafted with passion</p>
      </section>

      {/* 2. Brand Story Section */}
      <section className="max-w-4xl mx-auto px-6 mb-20">
        <div className="bg-white p-10 md:p-16 rounded-[60px] shadow-sm border border-pink-100 relative">
          <div className="absolute top-8 right-8 text-crochet-pink opacity-20 text-4xl">
            <FaStar />
          </div>
          
          <h2 className="text-4xl font-cursive text-crochet-pink mb-6 text-center">Our Little Story</h2>
          
          <div className="space-y-4 text-gray-700 text-lg leading-relaxed text-center">
            <p>
              <strong>Nidsscrochet</strong> began with a single hook, a ball of yarn, and a simple dream: 
              to bring warmth and smiles through the art of handmade crochet. 
              Every loop we create is a testament to our dedication to quality and creativity.
            </p>
            <p>
              Our aim is to move away from mass-produced items and return to the beauty of 
              <strong> "Crafting happiness, one stitch at a time"</strong>. Whether it’s a tiny plushie 
              or a custom accessory, each piece is uniquely designed to be a part of your story.
            </p>
            <div className="flex justify-center items-center gap-2 text-crochet-pink font-bold pt-4">
              <span>Made with</span>
              <FaHeart className="animate-pulse" />
              <span>by Nidhi Tripathi</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Contact Cards Grid */}
      <section className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 pb-24">
        {contacts.map((item, index) => (
          <a key={index} href={item.link} target="_blank" rel="noreferrer" 
             className="bg-white p-12 rounded-[50px] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group border border-pink-50">
            <div className={`text-6xl ${item.color} mb-6 transition-transform group-hover:scale-110`}>
              {item.icon}
            </div>
            <h2 className="text-4xl font-cursive text-crochet-pink mb-2">{item.title}</h2>
            <p className="text-gray-600 font-bold text-xl">{item.val}</p>
          </a>
        ))}
      </section>

      {/* 4. Footer */}
      <footer className="bg-crochet-dark text-white py-20 text-center">
        <h2 className="text-5xl font-cursive mb-6 text-white">Nidsscrochet</h2>
        <p className="opacity-80 mb-10 text-lg italic">Crafting happiness, one stitch at a time</p>
        <p className="text-sm opacity-40 uppercase tracking-widest">© 2025 Nidsscrochet. All rights reserved.</p>
      </footer>

      {/* Floating Action Button */}
      <button 
        onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
        className="fixed bottom-8 right-8 bg-crochet-pink w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform z-50"
      >
        <span className="text-2xl font-bold">↑</span>
      </button>
    </div>
  );
}