
import React, { useState } from 'react';
import { LINKS } from '../constants';

const ContactForm: React.FC = () => {
  const [name, setName] = useState('');
  const [service, setService] = useState('');

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Olá Rodrigo! Meu nome é ${name}. Gostaria de falar sobre o serviço de ${service || 'Design'}.`;
    const encoded = encodeURIComponent(message);
    window.open(`${LINKS.WHATSAPP}&text=${encoded}`, '_blank');
  };

  return (
    <section id="contato" className="py-24 bg-[#0a0a0b] text-white">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <div className="mb-14">
          <h2 className="text-blue-500 font-bold tracking-[0.2em] text-[10px] uppercase mb-4">VAMOS CONVERSAR</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Pronto para transformar<br />sua marca?</h3>
          <p className="text-slate-400 text-lg font-light">Preencha as informações abaixo para uma conversa mais direcionada</p>
        </div>

        <div className="bg-[#141417] p-8 md:p-14 rounded-[40px] border border-white/5 shadow-2xl">
          <form onSubmit={handleWhatsApp} className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                Seu nome
              </label>
              <input 
                required
                type="text" 
                placeholder="Como posso te chamar?"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#1c1c20] border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-blue-600 transition-all text-white placeholder:text-slate-600"
              />
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                Serviço desejado
              </label>
              <div className="relative group">
                <select 
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-[#1c1c20] border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-blue-600 transition-all text-white appearance-none cursor-pointer relative z-10"
                >
                  <option value="" disabled className="bg-[#1c1c20]">Selecione um serviço</option>
                  <option value="Identidade Visual" className="bg-[#1c1c20]">Identidade Visual</option>
                  <option value="Social Media" className="bg-[#1c1c20]">Social Media (Pacotes)</option>
                  <option value="Materiais Gráficos" className="bg-[#1c1c20]">Materiais Gráficos</option>
                  <option value="Plano Mensal" className="bg-[#1c1c20]">Plano Mensal</option>
                  <option value="Outro" className="bg-[#1c1c20]">Outro</option>
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none z-20 group-hover:text-white transition-colors">
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 pt-6">
              <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-4 shadow-xl shadow-blue-600/30 group active:scale-[0.98]"
              >
                <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                Iniciar conversa no WhatsApp
              </button>
              <p className="text-center text-slate-600 text-[10px] mt-8 uppercase tracking-[0.3em] font-bold">Respondemos em até 24 horas úteis</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
