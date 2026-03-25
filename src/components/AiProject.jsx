import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const AiProject = () => {
  const navigate = useNavigate();

  return (
    <div 
      className="brutalist-card h-full justify-between overflow-hidden relative cursor-pointer group hover:border-[var(--accent)] transition-all"
      onClick={() => navigate('/attendance')}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent)] rounded-bl-full group-hover:scale-110 transition-transform"></div>
      
      <div className="relative z-10">
        <span className="brutalist-tag bg-[var(--border)] text-white">AI Innovation</span>
        <h2 className="text-3xl md:text-5xl mt-6 pb-6 border-b-2 border-[var(--border)] pr-8">
          Face Recognition Attendance
        </h2>
        
        <span 
          className="mt-6 inline-block w-max bg-[var(--accent)] text-black px-6 py-3 font-bold uppercase tracking-widest border-2 border-[var(--border)] group-hover:bg-black group-hover:text-white transition-all shadow-[4px_4px_0px_var(--border)]"
        >
          VIEW CASE STUDY 🔗
        </span>
        
        <div className="flex flex-col py-6 gap-6 font-inter font-bold">
          <div className="flex items-center gap-4">
            <span className="w-8 h-8 flex items-center justify-center bg-[var(--border)] text-white">1</span>
            INPUT FRAME
          </div>
          <FiArrowRight className="ml-2 text-2xl text-[var(--accent)]" />
          <div className="flex items-center gap-4">
            <span className="w-8 h-8 flex items-center justify-center bg-[var(--border)] text-white">2</span>
            EMBEDDING MATCH
          </div>
          <FiArrowRight className="ml-2 text-2xl text-[var(--accent)]" />
          <div className="flex items-center gap-4">
            <span className="w-8 h-8 flex items-center justify-center bg-[var(--accent)] text-white">3</span>
            LOG REGISTERED
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiProject;
