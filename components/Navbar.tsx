
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 max-w-6xl flex justify-between items-center">
        <div className="flex items-center">
          <a href="#inicio" onClick={(e) => scrollToSection(e, 'inicio')} className="text-xl font-bold tracking-tighter text-white">
            RODRIGO <span className="text-blue-500">AQUINO</span>
          </a>
        </div>
        <div className="hidden md:flex items-center space-x-10">
          <a href="#inicio" onClick={(e) => scrollToSection(e, 'inicio')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Início</a>
          <a href="#servicos" onClick={(e) => scrollToSection(e, 'servicos')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Serviços</a>
          <a href="#projetos" onClick={(e) => scrollToSection(e, 'projetos')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Portfolio</a>
          <a href="#sobre" onClick={(e) => scrollToSection(e, 'sobre')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Sobre</a>
          <a 
            href="https://wa.me/5551999520281" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-blue-600 text-white px-8 py-2.5 rounded-full text-sm font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 active:scale-95"
          >
            Contato
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
