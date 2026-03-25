import React from 'react';
import { FiArrowRight } from 'react-icons/fi';

const Hero = () => {
  return (
    <div className="brutalist-card accent justify-between">
      <div>
        <h2 className="text-xl mb-4 font-inter text-white/80 uppercase">Graphic / UX Designer</h2>
        <h1 className="text-5xl md:text-8xl leading-[0.9] tracking-tighter text-white mb-8">
          SAMPATH <br /> GUPTHA
        </h1>
      </div>
      
      <div className="flex flex-col md:flex-row gap-6 mt-12 md:items-end justify-between">
        <p className="text-lg md:text-2xl font-inter font-medium leading-tight max-w-lg">
          I design & build digital experiences that connect human needs with technical possibilities.
        </p>
        
        <a href="#contact" className="inline-flex items-center gap-2 bg-white text-[var(--accent)] px-6 py-4 font-bold uppercase text-xl hover:bg-black hover:text-white transition-colors">
          Get in touch <FiArrowRight size={24} />
        </a>
      </div>
    </div>
  );
};

export default Hero;
