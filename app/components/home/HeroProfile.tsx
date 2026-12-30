'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiDownload, FiTerminal } from 'react-icons/fi';
import { useLanguage } from '../../(core)/i18n/context';
import { useViewMode } from '../../(core)/view/context';
import { getProjectById } from '../../(features)/projects/projectData';
import GestureStudy from './GestureStudy';
import { getExperienceData } from './experience/experienceData';
import { cvFileName, cvPath } from '../../(core)/cv';

export default function HeroSection() {
  const reduced = useReducedMotion();
  const { t, language } = useLanguage();
  const { setMode } = useViewMode();
  const current = getExperienceData()[0];
  const project = getProjectById('computer-vision-project');

  return (
    <section className="studio-container" aria-labelledby="hero-title">
      <div className="studio-hero">
        <div className="studio-hero-copy">
          <p className="mono-label">{t('studio.discipline')}</p>
          <motion.h1 id="hero-title" className="studio-name"
            initial={false}
            animate={reduced ? { y: 0 } : { y: [24, 0] }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            Vinícius <em>Bregoli.</em>
          </motion.h1>
          <p className="studio-role">{t('studio.role')}</p>
          <p className="studio-intro">{t('studio.intro')}</p>
          <div className="studio-actions">
            <Link className="studio-button" href="/projects">
              {t('studio.work')} <FiArrowUpRight aria-hidden />
            </Link>
            <button className="studio-text-link" onClick={() => setMode('terminal')}>
              {t('studio.terminal')} <FiTerminal aria-hidden />
            </button>
          </div>
        </div>
        {project && (
          <Link className="studio-gesture" href={`/projects/${project.id}`}>
            <figure>
              <GestureStudy />
              <figcaption>
                <span>01 / {project.title[language] || project.title.en}</span>
                <FiArrowUpRight aria-hidden />
              </figcaption>
            </figure>
          </Link>
        )}
      </div>
      <aside className="studio-hero-aside">
        <div className="studio-focus">
          <p className="mono-label">{t('studio.focus')}</p>
          <div>
            <p>{current.position[language] || current.position.en}</p>
            <p className="text-muted">{current.company} / {current.location}</p>
          </div>
        </div>
        <div>
          <p>{t('studio.degree')}</p>
          <p className="text-muted">PUCPR / 2025</p>
        </div>
        <a
          className="studio-text-link"
          href={cvPath(language)}
          download={cvFileName(language)}
        >
          <FiDownload aria-hidden />
          {t('hero.cta')}
        </a>
      </aside>
    </section>
  );
}
