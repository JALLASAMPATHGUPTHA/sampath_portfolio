import React from 'react';

const About = () => {
  return (
    <div className="brutalist-card h-full flex flex-col !p-0 overflow-hidden" id="about">
      {/* Brutalist Image Wrapper */}
      <div className="border-b-4 border-[var(--border)] aspect-[4/3] md:aspect-square overflow-hidden bg-black relative group cursor-pointer">
        <img 
          src="/profile.jpg" 
          alt="Sampath Guptha Headshot" 
          className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 group-hover:contrast-100 transition-all duration-500" 
        />
        <div className="absolute top-4 right-4 bg-white text-black px-3 py-1 text-xs font-black uppercase border-4 border-black shadow-[4px_4px_0px_#FF4D30]">
          ID: UX-DEV
        </div>
      </div>
      
      {/* Content Section */}
      <div className="p-6 md:p-8 flex flex-col flex-1 justify-between bg-[var(--bg-panel)]">
        <h2 className="text-3xl lg:text-4xl font-black mb-4 tracking-tight">ABOUT</h2>
        
        <p className="font-inter font-medium text-base text-[var(--text-muted)] mb-8">
          I'm a Computer Science student blending code and design. Passionate about building highly intuitive, real-world systems ranging from healthcare platforms to face recognition modules.
        </p>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          <span className="brutalist-tag border-2 border-[var(--border)] bg-transparent text-xs py-1 px-2 hover:bg-black hover:text-white transition-colors cursor-default">PROBLEM SOLVER</span>
          <span className="brutalist-tag border-2 border-[var(--border)] bg-transparent text-xs py-1 px-2 hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-black transition-colors cursor-default">DESIGNER</span>
          <span className="brutalist-tag border-2 border-[var(--border)] bg-black text-white text-xs py-1 px-2 hover:bg-white hover:text-black transition-colors cursor-default">DEVELOPER</span>
        </div>
      </div>
    </div>
  );
};

export default About;
