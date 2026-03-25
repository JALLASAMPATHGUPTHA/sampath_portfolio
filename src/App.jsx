import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import HealthcareCaseStudy from './pages/HealthcareCaseStudy';
import AttendanceCaseStudy from './pages/AttendanceCaseStudy';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/healthcare" element={<HealthcareCaseStudy />} />
            <Route path="/attendance" element={<AttendanceCaseStudy />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
