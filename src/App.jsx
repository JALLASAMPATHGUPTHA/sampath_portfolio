import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import CaseStudy from './components/CaseStudy';
import AiProject from './components/AiProject';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <Navbar />
        
        {/* Main Grid Wrapper */}
        <main className="pt-24 px-4 pb-12 max-w-[1400px] mx-auto auto-rows-min grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          
          <div className="col-span-1 md:col-span-2 lg:col-span-3 lg:row-span-2">
            <Hero />
          </div>

          <div className="col-span-1 lg:col-span-1 lg:row-span-2 flex flex-col gap-4">
            <About />
          </div>
          
          <div className="col-span-1 md:col-span-2 lg:col-span-2">
            <Skills />
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-2">
             <Certifications />
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-4">
            <CaseStudy />
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-2">
            <AiProject />
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-2">
            <Experience />
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-2 lg:col-start-2">
            <Contact />
          </div>
          
        </main>
        
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
