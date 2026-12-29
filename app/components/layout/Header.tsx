'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import LanguageSelector from './LanguageSelector';
import ViewModeToggle from './ViewModeToggle';
import TrafficLights from './TrafficLights';
import { useLanguage } from '../../(core)/i18n/context';
import { cn } from '../../(core)/utils/cn';

export default function Header() {
  const pathname = usePathname();
  const { t } = useLanguage();

  const navigation = [
    { name: t('nav.home'), href: '/', path: '~' },
    { name: t('nav.projects'), href: '/projects', path: '~/projects' },
    { name: t('nav.blog'), href: '/blog', path: '~/blog' },
    { name: t('nav.contact'), href: '/contact', path: '~/contact' },
    { name: t('nav.chat'), href: '/chat', path: '~/chat' },
  ];

  return (
    <header className="term-titlebar flex-col items-start! xl:flex-row xl:items-center! gap-3 xl:gap-4">
      <div className="flex items-start sm:items-center gap-3">
        <TrafficLights className="h-9 sm:h-auto max-[359px]:hidden" />
        <nav className="flex flex-wrap items-center gap-1">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'rounded-md px-3 py-1.5 text-sm transition-colors whitespace-nowrap',
                item.href === pathname
                  ? 'bg-primary/15 text-primary'
                  : 'text-muted hover:text-foreground hover:bg-foreground/5',
              )}
            >
              {item.path}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex w-full items-center justify-between gap-1 sm:justify-start sm:gap-3 xl:ml-auto xl:w-auto">
        <ViewModeToggle />
        <div className="flex items-center sm:border-l sm:border-line sm:pl-3">
          <LanguageSelector />
        </div>
        {/* The footer repeats these links, so phones can spare the room. */}
        <div className="hidden sm:flex items-center gap-3 border-l border-line pl-3">
          <a
            href="https://github.com/viniciusbregoli"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted hover:text-primary transition-colors"
          >
            <FaGithub className="h-5 w-5" />
          </a>
          <a
            href="https://linkedin.com/in/viniciusbregoli"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted hover:text-primary transition-colors"
          >
            <FaLinkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
    </header>
  );
}
