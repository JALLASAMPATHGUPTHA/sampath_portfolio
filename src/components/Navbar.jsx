import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[var(--bg-panel)] border-b border-[var(--border)]">
      <div className="max-w-[1400px] mx-auto flex justify-between items-center px-4 py-4">
        
        <a href="#" className="text-2xl font-black uppercase tracking-tighter flex items-center gap-2">
          <div className="w-6 h-6 bg-[var(--accent)]"></div>
          Sampath
        </a>

        <div className="flex gap-2 md:gap-4 font-inter font-bold text-sm md:text-base uppercase tracking-wider items-center">
          <a href="#work" className="p-3 hover:text-[var(--accent)] hover:bg-[var(--border)] hover:text-white transition-colors">Work</a>
          <a href="#skills" className="p-3 hover:text-[var(--accent)] hover:bg-[var(--border)] hover:text-white transition-colors">Skills</a>
          <a href="/resume.pdf" target="_blank" className="hover:bg-[var(--accent)] hover:text-white border-2 px-6 py-3 border-[var(--border)] transition-colors ml-2">Resume</a>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
