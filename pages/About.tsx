
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="space-y-24 pb-20">
      <section className="relative h-[60vh] flex items-center justify-center bg-black overflow-hidden">
        <img src="https://picsum.photos/seed/abouthero/1920/800" className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale" alt="About Hero" />
        <div className="relative text-center">
          <h1 className="text-7xl md:text-9xl font-sporty text-white uppercase tracking-tighter italic">We Are <span className="gold-text">Yosh</span></h1>
          <p className="text-white font-bold uppercase tracking-[0.4em] text-sm md:text-base mt-4">Redefining modern aesthetics since 2024</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 text-center space-y-10">
        <h2 className="text-5xl font-sporty uppercase">Our Philosophy</h2>
        <div className="space-y-6 text-xl text-gray-600 leading-relaxed font-light">
          <p>
            In an era where fashion is consumed faster than a tweet, <span className="font-bold text-black">Yosh.co</span> was born from a simple observation: 
            people were following trends, but losing their style.
          </p>
          <p className="italic text-3xl font-sporty text-black">
            "Fashion is not about trending, it's about styling."
          </p>
          <p>
            We don't create "fast fashion". We create icons. From the football pitch to the neon-lit 
            streets of the city, our pieces are designed for the bold, the sporty, and the unapologetically Gen-Z.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
           <h3 className="text-4xl font-sporty uppercase">The Gen-Z Aesthetic</h3>
           <p className="text-gray-600 text-lg">
             Our designs blend the high-performance energy of professional football gear with the oversized, 
             unstructured vibes of modern streetwear. We prioritize bold typography, premium metallics, and 
             durable fabrics that survive the grind.
           </p>
           <ul className="space-y-4 font-bold uppercase tracking-widest text-sm text-black">
             <li className="flex items-center space-x-4">
               <span className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-xs">01</span>
               <span>Bold & Unfiltered Designs</span>
             </li>
             <li className="flex items-center space-x-4">
               <span className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-xs text-white">02</span>
               <span>Premium Quality Engineering</span>
             </li>
             <li className="flex items-center space-x-4">
               <span className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-xs text-white">03</span>
               <span>Community-Led Fashion</span>
             </li>
           </ul>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src="https://picsum.photos/seed/a1/400/500" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" alt="a1" />
          <img src="https://picsum.photos/seed/a2/400/500" className="w-full h-full object-cover mt-8 grayscale hover:grayscale-0 transition-all" alt="a2" />
        </div>
      </section>
    </div>
  );
};

export default About;
