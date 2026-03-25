import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const HealthcareCaseStudy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-24 px-4 pb-12 max-w-[1400px] mx-auto min-h-screen">
      <Link to="/" className="brutalist-tag inline-block mb-8 bg-black text-white hover:bg-[var(--accent)] hover:text-black transition-colors font-black text-xl border-4 border-black px-6 py-3 cursor-pointer shadow-[6px_6px_0px_#FF4D30] active:translate-y-1 active:shadow-none">
        ← BACK TO HOME
      </Link>

      <div className="brutalist-card !bg-[var(--accent)] text-black mb-8 border-4 border-black p-8 md:p-12 overflow-visible">
        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-8">Healthcare <br/> Platform</h1>
        <p className="font-inter text-xl md:text-2xl font-bold max-w-4xl border-4 border-black bg-[var(--bg-page)] text-[var(--text-primary)] p-6 md:p-8 shadow-[12px_12px_0px_#000] relative -bottom-6">
          Designed and developed a microservices-based healthcare platform using React, Spring Boot, and MySQL enabling seamless patient-doctor interaction.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16 mb-8">
        <div className="brutalist-card col-span-1 border-4 border-black bg-[var(--bg-panel)] p-8">
          <h2 className="text-3xl font-black mb-6 uppercase text-[var(--accent)] drop-shadow-[2px_2px_0_#000]">Core Features</h2>
          <ul className="font-inter text-lg space-y-4 font-bold text-[var(--text-primary)]">
            <li className="border-b-4 border-black pb-4 hover:border-[var(--accent)] transition-colors">🔥 Secure Authentication</li>
            <li className="border-b-4 border-black pb-4 hover:border-[var(--accent)] transition-colors">⏱️ Appointment Scheduling</li>
            <li className="border-b-4 border-black pb-4 hover:border-[var(--accent)] transition-colors">🌐 Comprehensive REST APIs</li>
            <li className="border-b-4 border-black pb-4 hover:border-[var(--accent)] transition-colors">🛑 Role-based Access (Patients, Doctors, Admins)</li>
          </ul>
        </div>
        
        <div className="col-span-1 lg:col-span-2 flex flex-col gap-8">
          <div className="brutalist-card border-4 border-black !bg-black !text-white p-8">
            <h2 className="text-3xl font-black mb-4 uppercase text-white drop-shadow-[2px_2px_0_var(--accent)]">System Architecture</h2>
            <p className="font-inter text-lg font-medium leading-relaxed">
              We implemented a highly scalable architecture using Spring Boot to handle complex business logic, user auth, and robust data management in MySQL. 
              The React frontend is built to be extremely fast, providing an intuitive experience for patients booking appointments while handling administrative tools for doctors in an isolated dashboard layer.
            </p>
          </div>
          {/* Custom AI Architecture Presentation Images */}
          <div className="flex flex-col gap-12 w-full mt-4">
            
            {/* System Architecture Diagram */}
            <div className="group relative w-full border-4 border-black bg-white p-4 shadow-[8px_8px_0_#000]">
              <h3 className="text-3xl font-black uppercase text-black border-b-4 border-black pb-4 mb-6">Backend Architecture Pipeline</h3>
              <div className="w-full overflow-hidden border-4 border-black bg-black relative flex items-center justify-center p-4 min-h-[400px]">
                 <img 
                   src="/healthcare-architecture.png" 
                   alt="Microservices Architecture Diagram" 
                   className="w-full h-auto max-h-[800px] object-contain group-hover:scale-[1.02] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] opacity-95 group-hover:opacity-100 shadow-[0_0_20px_rgba(0,0,0,0.5)]" 
                 />
                 <div className="absolute bottom-4 right-4 bg-[var(--accent)] text-black font-black uppercase tracking-widest px-4 py-2 border-4 border-black text-sm z-10 shadow-[4px_4px_0_#000]">
                   SPRING BOOT | MYSQL
                 </div>
              </div>
            </div>

            {/* Design & Flow Wireframes */}
            <div className="group relative w-full border-4 border-black bg-white p-4 shadow-[8px_8px_0_#000]">
              <h3 className="text-3xl font-black uppercase text-black border-b-4 border-black pb-4 mb-6">Frontend UI & Flow Wireframes</h3>
              <div className="w-full overflow-hidden border-4 border-black bg-black relative flex items-center justify-center p-4 min-h-[400px]">
                 <img 
                   src="/healthcare-wireframes.png" 
                   alt="Healthcare Wireframe Flow" 
                   className="w-full h-auto max-h-[800px] object-contain group-hover:scale-[1.02] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] opacity-95 group-hover:opacity-100 shadow-[0_0_20px_rgba(0,0,0,0.5)]" 
                 />
                 <div className="absolute bottom-4 left-4 bg-black text-[var(--accent)] font-black uppercase tracking-widest px-4 py-2 border-4 border-[var(--accent)] text-sm z-10 shadow-[4px_4px_0_#FF4D30]">
                   REACT JS INTERFACE
                 </div>
              </div>
            </div>

          </div>
        </div>
      </div>
      
      <div className="brutalist-card border-4 border-black bg-white p-12 text-center my-12">
        <h2 className="text-4xl lg:text-6xl font-black uppercase mb-8 text-black">Ready to explore?</h2>
        <a 
          href="https://onlinevirtualconsultations.netlify.app" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="bg-[var(--accent)] text-black px-8 py-5 font-black text-2xl uppercase hover:bg-black hover:text-white transition-colors border-4 border-black inline-block shadow-[8px_8px_0px_#000] active:translate-y-2 active:shadow-none"
        >
          VIEW LIVE PLATFORM
        </a>
      </div>
    </main>
  );
};
export default HealthcareCaseStudy;
