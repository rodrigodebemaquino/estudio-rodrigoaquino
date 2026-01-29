
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Services from './components/Services';
import Packages from './components/Packages';
import About from './components/About';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  return (
    <div className="antialiased text-slate-900 bg-white">
      <Navbar />
      
      <main>
        <Hero />
        <Services />
        <Projects />
        <Packages />
        <About />
        <ContactForm />
      </main>
      
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;
