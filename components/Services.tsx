
import React from 'react';
import { LINKS } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24 bg-slate-900 text-white border-y border-white/5">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-20">
          <h2 className="text-blue-500 font-bold tracking-[0.2em] text-[10px] uppercase mb-4">Soluções Visuais</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Serviços</h3>
          <p className="text-slate-400 text-lg font-light max-w-2xl mx-auto">
            Comunicação visual estratégica para fortalecer sua marca em todos os pontos de contato
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
           {/* Identidade Visual Cluster */}
           <div className="bg-[#141417] border border-white/5 p-10 rounded-[40px] hover:border-blue-500/30 transition-colors">
              <div className="flex items-center gap-5 mb-10">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold">Identidade Visual</h4>
              </div>
              <ul className="space-y-6">
                {[
                  { t: "Logotipo", d: "Criação de marca única e memorável" },
                  { t: "Apresentações Institucionais", d: "Slides profissionais e propostas comerciais" },
                  { t: "Manual de Marca", d: "Guia completo de aplicação e tons" },
                  { t: "Aplicação Digital", d: "Padronização visual para o ecossistema online" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 group">
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-100">{item.t}</h5>
                      <p className="text-slate-500 text-sm">{item.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
           </div>

           {/* Materiais Gráficos Cluster */}
           <div className="bg-[#141417] border border-white/5 p-10 rounded-[40px] hover:border-blue-500/30 transition-colors">
              <div className="flex items-center gap-5 mb-10">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z" />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold">Materiais Gráficos</h4>
              </div>
              <ul className="space-y-6">
                {[
                  { t: "Folder & Editorial", d: "Apresentação institucional dobrada e catálogos" },
                  { t: "Banner & PDV", d: "Destaque visual para eventos e pontos de venda" },
                  { t: "Materiais Impressos", d: "Cartões, envelopes e papelaria corporativa" },
                  { t: "Comunicação Visual", d: "Materiais gráficos diversos para campanhas" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 group">
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-100">{item.t}</h5>
                      <p className="text-slate-500 text-sm">{item.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
           </div>
        </div>

        <div className="text-center pt-8">
           <p className="text-slate-500 text-sm mb-6 uppercase tracking-[0.2em] font-medium">Não encontrou o que precisava?</p>
           <a 
            href={LINKS.WHATSAPP}
            target="_blank"
            className="inline-flex items-center gap-3 text-blue-500 hover:text-white font-bold text-lg border-b-2 border-blue-500/20 hover:border-blue-500 transition-all pb-1"
           >
             Consulte demais serviços e materiais personalizados
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
           </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
