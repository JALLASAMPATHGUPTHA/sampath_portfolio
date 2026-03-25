import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full text-center py-8 font-inter font-black uppercase text-sm border-t-4 border-[var(--border)] tracking-widest mt-12 bg-white">
      SAMPATH GUPTHA &copy; {new Date().getFullYear()}
    </footer>
  );
};

export default Footer;
