// app/(features)/projects/[id]/page.tsx
'use client';

import { useParams } from 'next/navigation';
import { getProjectById } from '../projectData';
import { useViewMode } from '../../../(core)/view/context';
import ProjectNotFound from '../../../components/projects/ProjectNotFound';
import TerminalProjectDetail from '../../../components/projects/TerminalProjectDetail';
import ClassicProjectDetail from '../../../components/projects/ClassicProjectDetail';
import RetroProjectDetail from '../../../components/retro/RetroProjectDetail';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { mode } = useViewMode();
  // Looked up during render, not in an effect, so the server sends the project
  // itself instead of a loading line that waits for the JS.
  const project = getProjectById(id);

  if (!project) return <ProjectNotFound />;

  if (mode === 'terminal') return <TerminalProjectDetail project={project} />;
  if (mode === 'retro') return <RetroProjectDetail project={project} />;
  return <ClassicProjectDetail project={project} />;
}
