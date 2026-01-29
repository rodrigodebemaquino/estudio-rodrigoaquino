
import React from 'react';
import { LINKS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-24">
          
          <div className="w-56 h-56 md:w-80 md:h-80 flex-shrink-0 relative">
             <div className="absolute inset-0 blue-gradient rounded-[100%] scale-110 opacity-5 blur-3xl"></div>
             <div className="relative w-full h-full overflow-hidden rounded-[100%] border-[8px] border-white shadow-[0_25px_60px_rgba(0,0,0,0.12)]">
                <img 
                  src="https://i.ibb.co/NqJs57q/Whats-App-Image-2026-01-28-at-21-30-04.jpg" 
                  alt="Rodrigo Aquino" 
                  className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                />
             </div>
          </div>

          <div className="text-center md:text-left max-w-xl">
            <h2 className="text-blue-600 font-bold tracking-[0.25em] text-[10px] uppercase mb-4">Sobre mim</h2>
            <h3 className="text-4xl md:text-6xl font-bold text-slate-900 mb-8 leading-tight tracking-tight">
              Rodrigo Aquino
            </h3>
            
            <div className="space-y-6 text-slate-900 text-lg leading-relaxed font-normal">
              <p>
                Designer focado em elevar o posicionamento de empresas através de soluções visuais que comunicam valor e sofisticação.
              </p>
              <p>
                Mais do que estética, meu trabalho é sobre <strong>intenção estratégica</strong>. Transformo marcas em ativos poderosos, garantindo que cada pixel contribua para os seus objetivos de negócio.
              </p>
              <div className="relative mt-10">
                <span className="absolute -top-6 -left-2 text-7xl text-blue-50 opacity-10 font-serif">"</span>
                <p className="text-slate-400 font-light text-xl leading-snug relative z-10 pl-6 border-l-4 border-blue-500/30 italic">
                  O design estratégico não é apenas sobre o visual; é a ponte entre onde sua marca está e o lugar de destaque que ela merece ocupar no mercado.
                </p>
              </div>
            </div>
            
            <div className="mt-14 flex flex-wrap gap-5 justify-center md:justify-start">
              <a 
                href={LINKS.LINKEDIN} 
                target="_blank" 
                className="px-10 py-4 bg-slate-900 text-white font-bold rounded-full hover:bg-blue-600 transition-all hover:-translate-y-1 shadow-xl active:scale-95"
              >
                LinkedIn
              </a>
              <a 
                href={LINKS.BEHANCE} 
                target="_blank" 
                className="px-10 py-4 bg-slate-100 text-slate-800 font-bold rounded-full border border-slate-200 hover:bg-slate-200 hover:border-slate-300 hover:-translate-y-1 transition-all active:scale-95"
              >
                Portfólio Behance
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
