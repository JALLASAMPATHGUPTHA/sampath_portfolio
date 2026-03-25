import React from 'react';
import { useNavigate } from 'react-router-dom';

const CaseStudy = () => {
  const navigate = useNavigate();

  return (
    <div 
      className="brutalist-card cursor-pointer group hover:border-[var(--accent)] transition-all" 
      id="work"
      onClick={() => navigate('/healthcare')}
    >
      <div className="flex flex-col md:flex-row gap-8 justify-between">
        
        <div className="md:w-1/3 flex flex-col justify-between">
          <div>
            <span className="brutalist-tag mb-4 bg-black text-white inline-block">Case Study</span>
            <h2 className="text-4xl md:text-5xl mt-6 text-[var(--text-primary)]">
              Virtual Medical Consultation
            </h2>
          </div>
          
          <p className="font-inter font-medium text-lg mt-8 text-[var(--text-muted)]">
            A full-stack, WebRTC-enabled platform connecting patients directly with verified doctors.
          </p>

          <span 
            className="mt-8 mb-4 inline-block w-max bg-[var(--accent)] text-black px-6 py-3 font-bold uppercase tracking-widest border-2 border-[var(--border)] group-hover:bg-black group-hover:text-white transition-all shadow-[4px_4px_0px_var(--border)]"
          >
            VIEW CASE STUDY 🔗
          </span>
        </div>
        
        <div className="md:w-2/3 border-t-4 md:border-t-0 md:border-l-4 border-[var(--border)] pt-8 md:pt-0 md:pl-8 flex flex-col justify-center">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-inter text-xl text-[var(--text-primary)] font-bold">
            <li className="flex items-center gap-4">
              <span className="text-white bg-black w-8 h-8 flex items-center justify-center font-black">1</span> Flow Mapped
            </li>
            <li className="flex items-center gap-4">
              <span className="text-white bg-[var(--accent)] w-8 h-8 flex items-center justify-center font-black">2</span> Wireframes
            </li>
            <li className="flex items-center gap-4">
              <span className="text-white bg-black w-8 h-8 flex items-center justify-center font-black">3</span> React Frontend
            </li>
            <li className="flex items-center gap-4">
              <span className="text-white bg-[var(--accent)] w-8 h-8 flex items-center justify-center font-black">4</span> Real-time Video
            </li>
          </ul>

          <a 
            href="https://www.figma.com/proto/e5gCaRlJwVsEHsIVVtnYwa/JFSD?node-id=0-1&t=nhuxPsOQBAFW7lV7-1" 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()} // Prevent card click from firing when clicking Figma link
            className="w-full aspect-video border-4 border-[var(--border)] bg-[var(--border)] mt-8 hover:opacity-90 flex flex-col gap-4 items-center justify-center text-[var(--accent)] hover:text-white font-black uppercase tracking-widest text-lg transition-all duration-300 cursor-pointer shadow-[6px_6px_0px_#FF4D30]"
          >
            <span className="text-4xl">🔗</span>
            VIEW FIGMA PROTOTYPE
          </a>
        </div>
        
      </div>
    </div>
  );
};

export default CaseStudy;
