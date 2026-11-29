import React from 'react';
import { TiltProjectCardV3 } from './TiltProjectCardV3';
import { PROJECTS_DATA } from '../../data/portfolioData';

export const ProjectsSectionV3: React.FC = () => {
  return (
    <section
      id="projects-v3"
      className="relative w-full min-h-screen snap-start flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pointer-events-auto"
    >
      {/* Radiant ambient purple light */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-[170px] pointer-events-none" />

      <div className="w-full">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 pointer-events-none">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-xs font-serif text-purple-200 tracking-widest uppercase mb-3 pointer-events-auto">
            <span>03 // ARCHIVE</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-white">
            <span className="bg-gradient-to-r from-white via-purple-100 to-fuchsia-300 bg-clip-text text-transparent">
              Flagship Archives
            </span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-200 font-light font-sans max-w-xl mx-auto leading-relaxed">
            Four flagship projects spanning AI-driven full-stack platforms, desktop metadata sanitization, hybrid AI WAF microservices, and mobile applications.
          </p>
        </div>

        {/* Grid of exactly 4 large project cards cloned from V2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch pointer-events-none">
          {PROJECTS_DATA.map((project, index) => (
            <TiltProjectCardV3
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSectionV3;
