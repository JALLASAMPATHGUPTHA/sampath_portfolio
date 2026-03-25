import React from 'react';

const Certifications = () => {
  const certs = [
    { name: 'ServiceNow Admin', date: '2025', link: '/servicenow.jpg' },
    { name: 'Fintech Pro', date: '2024', link: '/fintech.jpg' }
  ];

  return (
    <div className="brutalist-card !bg-black !text-white !border-black dark:!border-white justify-between" id="certs">
      
      <div className="flex justify-between items-end mb-8 border-b-4 border-white pb-4">
        <h2 className="text-4xl lg:text-5xl text-[var(--accent)] m-0 leading-none">Certs</h2>
        <span className="text-white/40 text-sm md:text-xl font-black uppercase tracking-widest hidden sm:inline-block">Verified</span>
      </div>
      
      <div className="flex flex-col gap-4 font-inter uppercase font-black tracking-tight w-full">
        {certs.map((c, i) => (
          <a 
            key={i} 
            href={c.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-white text-black hover:bg-[var(--accent)] hover:translate-x-2 transition-all border-4 border-black group cursor-pointer"
          >
            <span className="text-xl md:text-2xl leading-none flex items-center gap-4">
              {c.name}
              <span className="text-xs border-2 border-black px-2 py-1 bg-black text-white group-hover:bg-white group-hover:text-black transition-colors hidden md:inline-block">
                VIEW CERT
              </span>
            </span>
            <span className="text-sm md:text-lg bg-black text-white px-4 py-2 mt-4 sm:mt-0 border-2 border-black inline-block w-max">{c.date}</span>
          </a>
        ))}
      </div>

    </div>
  );
};

export default Certifications;
