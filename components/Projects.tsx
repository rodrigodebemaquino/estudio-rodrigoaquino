
import React from 'react';
import ProjectCard from './ProjectCard';
import { PROJECTS, LINKS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projetos" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-widest text-sm uppercase mb-3">Trabalhos Recentes</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Projetos em Destaque</h3>
          <div className="w-20 h-1.5 blue-gradient mx-auto rounded-full mt-6"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {PROJECTS.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        
        <div className="mt-20 text-center">
          <a 
            href={LINKS.BEHANCE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-10 py-5 bg-white border border-slate-200 text-slate-900 font-bold rounded-full hover:shadow-xl transition-all"
          >
            Ver portfólio completo no Behance
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
