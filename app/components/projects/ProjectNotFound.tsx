'use client';

import { useLanguage } from '../../(core)/i18n/context';
import NotFoundView from '../common/NotFoundView';

export default function ProjectNotFound() {
  const { t } = useLanguage();

  return (
    <NotFoundView
      title={t('projects.notFound')}
      description={t('projects.notFoundDesc')}
      href="/projects"
      linkLabel={t('projects.backToProjects')}
      command="cat projects/unknown.md"
    />
  );
}
