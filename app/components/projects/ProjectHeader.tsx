'use client';

import Link from 'next/link';
import { FiChevronLeft } from 'react-icons/fi';
import { Project } from '../../(features)/projects/projectData';
import { Language, translations } from '../../(core)/i18n/translations';

interface ProjectHeaderProps {
  project: Project;
  language: Language;
}

export default function ProjectHeader({ project, language }: ProjectHeaderProps) {
  return (
    <div className="relative bg-grid pt-12 pb-16 overflow-hidden">
      <div className="absolute top-0 right-[15%] w-96 h-96 glow-accent blur-3xl opacity-30 -z-10" />

      <div className="relative max-w-5xl mx-auto px-[clamp(1.5rem,6vw,6.5rem)] xl:px-6 w-full">
        {/* CSS entrance: a JS one would keep the server-rendered title hidden until hydration. */}
        <div className="term-entry mb-10">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 py-2 -my-2 font-mono text-sm text-muted hover:text-primary transition-colors"
          >
            <FiChevronLeft className="group-hover:-translate-x-1 transition-transform" />
            {translations['projects.backToProjects'][language] || translations['projects.backToProjects'].en}
          </Link>
        </div>

        <div className="term-entry">
          <p className="mono-label mb-4">
            {`// ${translations['projects.project'][language] || translations['projects.project'].en}`}
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-normal text-foreground mb-6 tracking-tight text-balance">
            {project.title[language] || project.title.en}
          </h1>
          <p className="text-muted text-lg md:text-xl max-w-3xl leading-relaxed">
            {project.description[language] || project.description.en}
          </p>
        </div>
      </div>
    </div>
  );
}
