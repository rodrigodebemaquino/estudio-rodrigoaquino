
import React from 'react';
import { LINKS } from '../constants';

const Footer: React.FC = () => {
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
    <footer className="bg-slate-900 text-white py-20 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <span className="text-2xl font-bold tracking-tighter mb-6 block">
              RODRIGO <span className="text-blue-500">AQUINO</span>
            </span>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Design estratégico focado em resultados reais. Transformando ideias em comunicações visuais de alto impacto para marcas que desejam o topo.
            </p>
          </div>
          
          <div className="flex flex-col">
            <h4 className="text-lg font-bold mb-6 text-white">Navegação</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#inicio" onClick={(e) => scrollToSection(e, 'inicio')} className="hover:text-blue-500 transition-colors">Início</a></li>
              <li><a href="#projetos" onClick={(e) => scrollToSection(e, 'projetos')} className="hover:text-blue-500 transition-colors">Projetos</a></li>
              <li><a href="#servicos" onClick={(e) => scrollToSection(e, 'servicos')} className="hover:text-blue-500 transition-colors">Serviços</a></li>
              <li><a href="#sobre" onClick={(e) => scrollToSection(e, 'sobre')} className="hover:text-blue-500 transition-colors">Sobre</a></li>
            </ul>
          </div>
          
          <div className="flex flex-col">
            <h4 className="text-lg font-bold mb-6 text-white">Contato</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li>
                <a href={LINKS.WHATSAPP} target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors flex items-center">
                  WhatsApp: (51) 99952-0281
                </a>
              </li>
              <li>
                <a href="mailto:rodrigoaquinodg@gmail.com" className="hover:text-blue-500 transition-colors flex items-center">
                  rodrigoaquinodg@gmail.com
                </a>
              </li>
              <li>
                <a href={LINKS.LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors flex items-center">
                  LinkedIn Profile
                </a>
              </li>
              <li>
                <a href={LINKS.BEHANCE} target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors flex items-center">
                  Behance Portfolio
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-500 uppercase tracking-[0.2em] font-medium">
          <p>© {new Date().getFullYear()} Rodrigo Aquino. Todos os direitos reservados.</p>
          <p>DESIGN & ESTRATÉGIA</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
