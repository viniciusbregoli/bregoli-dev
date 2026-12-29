'use client';

import Link from 'next/link';
import { FiArrowUpRight, FiChevronLeft } from 'react-icons/fi';
import { useViewMode } from '../../(core)/view/context';
import RetroWindow from '../retro/RetroWindow';
import CommandLine from '../terminal/CommandLine';
import SectionTitle from './SectionTitle';

interface NotFoundViewProps {
  title: string;
  description: string;
  /** Where the way out leads, and its label in the classic and retro views. */
  href: string;
  linkLabel: string;
  /** The command that "failed", shown in the terminal view. */
  command: string;
}

/** A missing page, dressed for whichever view the visitor is in. */
export default function NotFoundView({
  title,
  description,
  href,
  linkLabel,
  command,
}: NotFoundViewProps) {
  const { mode } = useViewMode();

  if (mode === 'retro') {
    return (
      <RetroWindow title="404.html">
        <h2>{title}</h2>
        <p>{description}</p>
        <p className="mt-3">
          <Link href={href} className="retro-btn">
            « {linkLabel}
          </Link>
        </p>
      </RetroWindow>
    );
  }

  if (mode === 'terminal') {
    return (
      <div className="space-y-4 leading-relaxed">
        <CommandLine command={command}>
          <div className="space-y-1">
            <p className="text-primary">{title}</p>
            <p className="text-muted">{description}</p>
          </div>
        </CommandLine>
        <Link
          href={href}
          className="inline-flex items-center gap-2 py-2 text-sm text-secondary hover:text-primary transition-colors"
        >
          <FiChevronLeft /> cd {href === '/' ? '~' : '../'}
        </Link>
      </div>
    );
  }

  return (
    <section className="studio-container studio-section min-h-[50vh]">
      <SectionTitle eyebrow="404">{title}</SectionTitle>
      <p className="mt-4 text-muted">{description}</p>
      <Link className="studio-text-link mt-8" href={href}>
        {linkLabel} <FiArrowUpRight aria-hidden />
      </Link>
    </section>
  );
}
