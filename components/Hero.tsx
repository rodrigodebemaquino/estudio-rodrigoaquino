
import React from 'react';
import { LINKS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative min-h-[95vh] flex items-center pt-32 pb-48 overflow-hidden bg-slate-900 text-white">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10 text-center">
        <div className="animate-fade-in space-y-12">
          <div className="inline-flex items-center px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-[0.3em] text-blue-400 uppercase">
            <span className="w-2 h-2 rounded-full bg-blue-500 mr-2 animate-pulse"></span>
            DESIGN & ESTRATÉGIA
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-[68px] font-bold leading-[1.15] tracking-tight max-w-[950px] mx-auto">
            Design para marcas que buscam <span className="text-blue-500">crescer e se destacar</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-light">
            Estratégia visual para empresas que buscam diferenciação, autoridade e resultados de alto valor através do design corporativo.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-10">
            <a 
              href={LINKS.WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-blue-500 transition-all hover:-translate-y-1 shadow-2xl shadow-blue-600/30 active:scale-95"
            >
              Iniciar Projeto
            </a>
            <a 
              href={LINKS.BEHANCE}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 border border-white/10 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-all hover:border-white/30 active:scale-95"
            >
              Ver Portfólio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
