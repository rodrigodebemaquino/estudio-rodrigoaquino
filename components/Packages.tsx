
import React from 'react';
import { PACKAGES, LINKS } from '../constants';

const Packages: React.FC = () => {
  return (
    <section id="pacotes" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-3">Planos Mensais</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Social Media</h3>
          <p className="text-slate-500 max-w-xl mx-auto text-lg font-light">
            Escolha o plano ideal para manter sua marca ativa e relevante nas redes sociais
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PACKAGES.map(pkg => (
            <div 
              key={pkg.id} 
              className={`relative p-10 rounded-[40px] transition-all duration-500 flex flex-col ${pkg.isPopular ? 'bg-[#0d0d0f] text-white shadow-2xl lg:scale-105 z-10' : 'bg-white border border-slate-100 shadow-sm'}`}
            >
              {pkg.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white text-[10px] font-black px-6 py-2 rounded-full uppercase tracking-tighter shadow-lg flex items-center">
                  <svg className="w-3 h-3 mr-1.5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  Mais Popular
                </div>
              )}
              
              <div className="text-center mb-10">
                <h4 className="text-2xl font-bold mb-3">{pkg.name}</h4>
                <p className={`text-sm leading-relaxed px-4 ${pkg.isPopular ? 'text-slate-400' : 'text-slate-500'}`}>{pkg.description}</p>
              </div>
              
              <div className="mb-10 text-center">
                <span className={`text-2xl font-bold uppercase tracking-[0.2em] ${pkg.isPopular ? 'text-blue-400' : 'text-slate-400'}`}>
                  sob consulta
                </span>
              </div>
              
              <ul className="space-y-5 mb-12 flex-grow">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm">
                    <div className={`w-5 h-5 mr-4 rounded-full flex items-center justify-center flex-shrink-0 ${pkg.isPopular ? 'bg-blue-600/20 text-blue-500' : 'bg-blue-50 text-blue-600'}`}>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className={pkg.isPopular ? 'text-slate-300' : 'text-slate-600'}>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a 
                href={LINKS.WHATSAPP}
                target="_blank"
                className={`w-full px-8 py-5 rounded-full font-bold text-center transition-all flex items-center justify-center gap-3 active:scale-95 ${pkg.isPopular ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-black text-white hover:bg-slate-800'}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Solicitar Proposta
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
