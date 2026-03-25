import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const AttendanceCaseStudy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-24 px-4 pb-12 max-w-[1400px] mx-auto min-h-screen">
      <Link to="/" className="brutalist-tag inline-block mb-8 bg-black text-white hover:bg-white hover:text-black transition-colors font-black text-xl border-4 border-black px-6 py-3 cursor-pointer shadow-[6px_6px_0px_var(--border)] active:translate-y-1 active:shadow-none">
        ← BACK TO HOME
      </Link>

      <div className="brutalist-card !bg-black text-white mb-8 border-4 border-black p-8 md:p-12 overflow-visible">
        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-8 text-white drop-shadow-[4px_4px_0_var(--accent)]">Face Recog <br/> Attendance</h1>
        <p className="font-inter text-xl md:text-2xl font-bold max-w-4xl border-4 border-black bg-[var(--accent)] text-black p-6 md:p-8 shadow-[12px_12px_0px_#ffffff] relative -bottom-6">
          Built a real-time attendance system using OpenCV and InsightFace to seamlessly detect and recognize students from high-speed video streams.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16 mb-8">
        
        <div className="col-span-1 lg:col-span-2 flex flex-col gap-8">
          {/* Custom Drawn Pipeline Flow */}
          <div className="w-full bg-[var(--accent)] border-4 border-black flex flex-col p-6 md:p-8 gap-6 shadow-[8px_8px_0_#000]">
             <h3 className="text-2xl md:text-3xl font-black uppercase text-black border-b-4 border-black pb-4">Real-Time Processing Pipeline</h3>
             
             <div className="flex flex-col gap-2 font-inter font-black uppercase text-sm md:text-lg text-black">
                
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-black text-white border-4 border-black flex items-center justify-center text-xl md:text-2xl group-hover:scale-110 transition-transform">1</div>
                  <div className="flex-1 bg-white border-4 border-black p-3 md:p-4 shadow-[4px_4px_0_#000]">📹 Live Camera Feed (OpenCV Stream)</div>
                </div>
                
                <div className="w-1 border-l-4 border-black h-6 md:h-8 ml-6 md:ml-8 border-dashed"></div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-black text-white border-4 border-black flex items-center justify-center text-xl md:text-2xl group-hover:scale-110 transition-transform">2</div>
                  <div className="flex-1 bg-white border-4 border-black p-3 md:p-4 shadow-[4px_4px_0_#000]">🖼️ Extract & Crop Facial Frames</div>
                </div>

                <div className="w-1 border-l-4 border-black h-6 md:h-8 ml-6 md:ml-8 border-dashed"></div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-black text-white border-4 border-black flex items-center justify-center text-xl md:text-2xl group-hover:scale-110 transition-transform">3</div>
                  <div className="flex-1 bg-black text-[var(--accent)] border-4 border-black p-3 md:p-4 shadow-[4px_4px_0_#fff]">🤖 InsightFace Encoding & Match</div>
                </div>

                <div className="w-1 border-l-4 border-black h-6 md:h-8 ml-6 md:ml-8 border-dashed"></div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-black text-white border-4 border-black flex items-center justify-center text-xl md:text-2xl group-hover:scale-110 transition-transform">4</div>
                  <div className="flex-1 bg-white border-4 border-black p-3 md:p-4 shadow-[4px_4px_0_#000]">⚡ Verify Role & Access Rights</div>
                </div>

                <div className="w-1 border-l-4 border-black h-6 md:h-8 ml-6 md:ml-8 border-solid"></div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-white text-black border-4 border-black flex items-center justify-center text-xl md:text-2xl group-hover:scale-110 transition-transform">🗸</div>
                  <div className="flex-1 bg-black text-white border-4 border-black p-3 md:p-4 shadow-[4px_4px_0_#fff]">🗄️ Save Log to Supabase Cloud DB</div>
                </div>

             </div>
          </div>
          
          <div className="brutalist-card border-4 border-black bg-[var(--bg-panel)] p-8">
            <h2 className="text-3xl font-black mb-4 uppercase">Technology Stack & Impact</h2>
            <p className="font-inter text-lg font-medium leading-relaxed mb-6">
              Leveraging the power of InsightFace for highly accurate facial embeddings, this system dramatically speeds up roll calls in university classes. 
              By integrating Supabase, the system reliably syncs multi-user class management data and auto-generates comprehensive attendance log reports without manual intervention.
            </p>
          </div>
        </div>

        <div className="brutalist-card col-span-1 border-4 border-black bg-white p-8 order-last md:order-none h-full">
          <h2 className="text-3xl font-black mb-6 uppercase text-black drop-shadow-[2px_2px_0_var(--accent)]">Key Capabilities</h2>
          <ul className="font-inter text-lg space-y-4 font-bold text-black">
            <li className="border-b-4 border-black pb-4 hover:text-[var(--accent)] hover:translate-x-2 transition-all">📸 OpenCV Video Streaming</li>
            <li className="border-b-4 border-black pb-4 hover:text-[var(--accent)] hover:translate-x-2 transition-all">🤖 InsightFace Detection</li>
            <li className="border-b-4 border-black pb-4 hover:text-[var(--accent)] hover:translate-x-2 transition-all">🗄️ Supabase Secure Storage</li>
            <li className="border-b-4 border-black pb-4 hover:text-[var(--accent)] hover:translate-x-2 transition-all">👥 Multi-User Class Management</li>
            <li className="border-b-4 border-black pb-4 hover:text-[var(--accent)] hover:translate-x-2 transition-all">📊 Automated Actionable Reporting</li>
          </ul>
        </div>
      </div>
      
      <div className="brutalist-card border-4 border-black bg-[var(--accent)] p-12 text-center text-black my-12 hidden md:block">
        <h2 className="text-4xl lg:text-6xl font-black uppercase mb-8">View the live project tracker</h2>
        <a 
          href="https://glug-logbook.vercel.app/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="bg-black text-[var(--accent)] px-8 py-5 font-black text-2xl uppercase hover:bg-white hover:text-black transition-colors border-4 border-black inline-block shadow-[8px_8px_0px_rgba(0,0,0,0.5)] active:translate-y-2 active:shadow-none"
        >
          VISIT DEMO PLATFORM
        </a>
      </div>
    </main>
  );
};
export default AttendanceCaseStudy;
