'use client';

import { useLanguage } from './(core)/i18n/context';
import NotFoundView from './components/common/NotFoundView';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <NotFoundView
      title={t('notFound.title')}
      description={t('notFound.description')}
      href="/"
      linkLabel={t('notFound.back')}
      command="cd ./unknown"
    />
  );
}
