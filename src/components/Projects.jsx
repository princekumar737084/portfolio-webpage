import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Eye,
  Layers,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import scaraPhoto from '../assets/project-scara-hv-test.jpg';
import SectionHeading from './ui/SectionHeading';
import ProjectIllustration from './visuals/ProjectIllustration';
import WorkflowDiagram from './visuals/WorkflowDiagram';

const CATEGORIES = ['All', ...new Set(PROJECTS.map((p) => p.category))];

function ProjectVisual({ project, showPhoto }) {
  if (project.id === 'scara-hv-testing' && showPhoto) {
    return (
      <div className="relative w-full h-full overflow-hidden">
        <img
          src={scaraPhoto}
          alt={project.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#040812]/80 via-transparent to-[#040812]/25 pointer-events-none" />
      </div>
    );
  }
  return <ProjectIllustration type={project.illustration} />;
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [modalViewMode, setModalViewMode] = useState('photo');

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    if (activeProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  const openProject = (project) => {
    setModalViewMode('photo');
    setActiveProject(project);
  };

  return (
    <section id="projects" className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="04 // Featured Industrial Projects"
          title="Automation Systems &"
          highlight="Field Deployments"
          subtitle="Click any project card to inspect the full process workflow diagram, key engineering scope, and control technologies."
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer"
                style={{
                  background: active ? 'var(--accent-cyan-soft)' : 'var(--bg-surface)',
                  borderColor: active ? 'var(--border-accent)' : 'var(--border-subtle)',
                  color: active ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const isHeroWide = selectedCategory === 'All' && idx === 0;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  whileHover={{ y: -5 }}
                  onClick={() => openProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openProject(project);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className={`group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400/70 ${
                    isHeroWide ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  {/* Visual Header */}
                  <div
                    className={`relative w-full overflow-hidden border-b ${
                      isHeroWide ? 'aspect-[16/8.2]' : 'aspect-16/10'
                    }`}
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <ProjectVisual project={project} showPhoto={true} />

                    {/* Top Badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-20">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase tracking-wider bg-[#040812]/80 text-cyan-300 border border-cyan-400/35 backdrop-blur-md">
                        PRJ-{project.number} · {project.category}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-mono bg-[#040812]/80 text-slate-200 border border-slate-400/25 backdrop-blur-md">
                        {project.keySpec}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex flex-col flex-1">
                    <div
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider mb-2"
                      style={{ color: 'var(--accent-cyan)' }}
                    >
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{project.company}</span>
                    </div>

                    <h3
                      className="font-display text-xl font-bold leading-snug group-hover:text-cyan-400 transition-colors"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {project.title}
                    </h3>

                    <p
                      className="mt-2.5 text-sm leading-relaxed flex-1"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.shortDesc}
                    </p>

                    {/* Mini Workflow Strip on wide card */}
                    {isHeroWide && (
                      <div className="mt-5 pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                        <WorkflowDiagram steps={project.workflow} compact />
                      </div>
                    )}

                    {/* Tech Chips */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, isHeroWide ? 6 : 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-mono border"
                          style={{
                            background: 'var(--bg-elevated)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-muted)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                      {!isHeroWide && project.technologies.length > 4 && (
                        <span
                          className="px-2.5 py-1 rounded-lg text-[11px] font-mono border"
                          style={{
                            background: 'var(--accent-cyan-soft)',
                            borderColor: 'var(--border-accent)',
                            color: 'var(--accent-cyan)',
                          }}
                        >
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Footer Action Cue */}
                    <div
                      className="mt-5 pt-4 border-t flex items-center justify-between text-xs font-semibold"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--accent-cyan)',
                      }}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" />
                        <span>View Workflow &amp; Details</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Interactive Technical Project Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-70 flex items-center justify-center p-4 sm:p-6 bg-[#02050b]/80 backdrop-blur-md overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border shadow-2xl"
              style={{
                background: 'var(--bg-elevated)',
                borderColor: 'var(--border-accent)',
              }}
            >
              {/* Sticky Modal Top Bar */}
              <div
                className="sticky top-0 z-30 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b backdrop-blur-xl"
                style={{
                  background: 'var(--bg-surface-strong)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="font-mono text-xs uppercase tracking-widest shrink-0"
                    style={{ color: 'var(--accent-cyan)' }}
                  >
                    PRJ-{activeProject.number}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>·</span>
                  <span
                    className="text-xs font-mono truncate"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {activeProject.category}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border cursor-pointer transition-colors hover:border-cyan-400/60"
                  style={{
                    background: 'var(--bg-base)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Hero Visual Banner */}
              <div className="relative aspect-[16/8.2] w-full border-b overflow-hidden" style={{ borderColor: 'var(--border-subtle)' }}>
                <ProjectVisual
                  project={activeProject}
                  showPhoto={modalViewMode === 'photo'}
                />
                {activeProject.id === 'scara-hv-testing' && (
                  <button
                    type="button"
                    onClick={() =>
                      setModalViewMode((m) => (m === 'photo' ? 'schematic' : 'photo'))
                    }
                    className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono bg-[#040812]/85 text-cyan-300 border border-cyan-400/40 backdrop-blur-md cursor-pointer hover:bg-[#040812]"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>
                      {modalViewMode === 'photo'
                        ? 'View Control Schematic'
                        : 'View Visual Render'}
                    </span>
                  </button>
                )}
              </div>

              {/* Modal Content */}
              <div className="p-6 sm:p-8 space-y-8">
                <div>
                  <div
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider mb-2"
                    style={{ color: 'var(--accent-cyan)' }}
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    <span>{activeProject.company}</span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {activeProject.title}
                  </h3>
                  <p
                    className="mt-3 text-base leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {activeProject.shortDesc}
                  </p>
                </div>

                {/* Process Workflow Diagram */}
                <div
                  className="p-5 rounded-2xl border"
                  style={{
                    background: 'var(--bg-base)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div
                    className="font-mono text-xs uppercase tracking-widest mb-4"
                    style={{ color: 'var(--accent-cyan)' }}
                  >
                    Process Workflow Sequence
                  </div>
                  <WorkflowDiagram steps={activeProject.workflow} />
                </div>

                {/* Key Technical Scope */}
                <div>
                  <div
                    className="font-mono text-xs uppercase tracking-widest mb-3"
                    style={{ color: 'var(--accent-cyan)' }}
                  >
                    Key Engineering Scope
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeProject.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 p-3.5 rounded-xl border text-sm leading-relaxed"
                        style={{
                          background: 'var(--bg-base)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: 'var(--accent-cyan)' }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies Used */}
                <div>
                  <div
                    className="font-mono text-xs uppercase tracking-widest mb-3"
                    style={{ color: 'var(--accent-cyan)' }}
                  >
                    Systems &amp; Technologies Used
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3.5 py-1.5 rounded-xl text-xs font-mono border"
                        style={{
                          background: 'var(--accent-cyan-soft)',
                          borderColor: 'var(--border-accent)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
