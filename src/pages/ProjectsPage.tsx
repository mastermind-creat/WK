import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ExternalLink, Github, Search, Filter, ArrowRight, Layers, Cpu, Globe, X, Lock, BookOpen } from 'lucide-react';
import { useState, useMemo, useEffect } from 'react';
import { projects, type Project } from '../data/portfolio';
import { normalizeExternalUrl } from '../utils/contact';

const ProjectDetailModal = ({
    project,
    onClose,
}: {
    project: Project | null;
    onClose: () => void;
}) => {
    useEffect(() => {
        if (!project) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [project, onClose]);

    const hasLive = project && project.liveUrl && project.liveUrl !== '#';
    const hasGithub = project && project.githubUrl && project.githubUrl !== '#';

    return (
        <AnimatePresence>
            {project && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/75 backdrop-blur-md"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.94, y: 16 }}
                        className="relative w-full max-w-4xl border rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col lg:flex-row"
                        style={{ backgroundColor: 'var(--bg-main)', borderColor: 'var(--border-main)' }}
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close project preview"
                            className="absolute top-4 right-4 w-10 h-10 rounded-full border bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary-600 transition-colors z-20 border-white/20"
                        >
                            <X size={18} />
                        </button>

                        <div className="w-full lg:w-1/2 h-56 lg:h-auto shrink-0 relative bg-zinc-900">
                            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                        </div>

                        <div className="w-full lg:w-1/2 p-6 md:p-9 space-y-5 overflow-y-auto custom-scrollbar">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[11px] font-bold uppercase tracking-wider text-primary-500">
                                    {project.status} · {project.year}
                                </span>
                            </div>

                            <h2 className="text-2xl md:text-3xl font-black tracking-tight" style={{ color: 'var(--text-main)' }}>
                                {project.title}
                            </h2>

                            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                                {project.description}
                            </p>

                            <div>
                                <div className="text-[11px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
                                    Tech Stack
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 rounded-full border text-xs font-medium"
                                            style={{ borderColor: 'var(--border-main)', color: 'var(--text-main)', backgroundColor: 'var(--bg-surface)' }}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2.5 pt-2">
                                <Link
                                    to={`/projects/${project.slug}`}
                                    onClick={onClose}
                                    className="px-5 py-3 bg-primary-600 text-white rounded-xl font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 hover:bg-primary-700 transition-colors"
                                >
                                    <BookOpen size={14} /> Full Case Study
                                </Link>
                                {hasLive && (
                                    <a
                                        href={normalizeExternalUrl(project.liveUrl)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-5 py-3 border rounded-xl font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 hover:border-primary-500 transition-colors"
                                        style={{ borderColor: 'var(--border-main)', color: 'var(--text-main)', backgroundColor: 'var(--bg-surface)' }}
                                    >
                                        Live Site <ExternalLink size={14} />
                                    </a>
                                )}
                                {hasGithub && (
                                    <a
                                        href={normalizeExternalUrl(project.githubUrl)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-5 py-3 border rounded-xl font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 hover:border-primary-500 transition-colors"
                                        style={{ borderColor: 'var(--border-main)', color: 'var(--text-main)', backgroundColor: 'var(--bg-surface)' }}
                                    >
                                        Source <Github size={14} />
                                    </a>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

const ProjectsPage = () => {
    const [filter, setFilter] = useState<'all' | 'systems' | 'websites' | 'prototypes'>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const filteredProjects = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return [...projects]
            .sort((a, b) => a.priority - b.priority || Number(b.year) - Number(a.year))
            .filter((project) => {
                const matchesFilter = filter === 'all' || project.category === filter;
                const matchesSearch =
                    !q ||
                    project.title.toLowerCase().includes(q) ||
                    project.description.toLowerCase().includes(q) ||
                    project.tags.some((tag) => tag.toLowerCase().includes(q));
                return matchesFilter && matchesSearch;
            });
    }, [filter, searchQuery]);

    const categories = [
        { id: 'all' as const, label: 'All Projects', icon: Filter },
        { id: 'systems' as const, label: 'Systems', icon: Cpu },
        { id: 'websites' as const, label: 'Websites', icon: Globe },
        { id: 'prototypes' as const, label: 'Prototypes', icon: Layers },
    ].filter((cat) => cat.id === 'all' || projects.some((p) => p.category === cat.id));

    return (
        <div className="min-h-screen pt-28 md:pt-36 pb-20 relative" style={{ backgroundColor: 'var(--bg-main)' }}>
            <Helmet>
                <title>Projects & Case Studies | Wambia Kennedy</title>
                <meta name="description" content="Explore web applications, software systems, and full-stack case studies built by Wambia Kennedy." />
            </Helmet>

            <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />

            <div className="container-custom relative z-10">
                {/* Header */}
                <motion.div className="text-center mb-12 md:mb-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-600/10 border border-primary-500/20 mb-4 font-bold text-[11px] uppercase tracking-wider text-primary-500">
                        <Layers size={13} />
                        <span>{projects.length} Shipped Projects</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">
                        Project <span className="gradient-text">Archive</span>
                    </h1>
                    <p className="max-w-xl mx-auto text-sm md:text-base" style={{ color: 'var(--text-muted)' }}>
                        Filter by category or technology, preview quickly, or open a full case study.
                    </p>
                </motion.div>

                {/* Controls */}
                <div className="mb-12 space-y-5">
                    <div className="flex flex-wrap justify-center gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setFilter(cat.id)}
                                className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider border inline-flex items-center gap-2 transition-colors ${
                                    filter === cat.id
                                        ? 'bg-primary-600 border-primary-600 text-white'
                                        : 'hover:border-primary-500/50'
                                }`}
                                style={
                                    filter === cat.id
                                        ? undefined
                                        : { backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)', color: 'var(--text-muted)' }
                                }
                            >
                                <cat.icon size={14} />
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    <div className="max-w-xl mx-auto relative">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-500" size={18} />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            aria-label="Search projects"
                            placeholder="Search by name, stack, or keyword..."
                            className="w-full border py-3.5 pl-12 pr-5 rounded-2xl text-sm focus:outline-none focus:border-primary-500 transition-colors"
                            style={{
                                backgroundColor: 'rgba(var(--bg-surface-rgb), 0.9)',
                                borderColor: 'var(--border-main)',
                                color: 'var(--text-main)',
                            }}
                        />
                    </div>
                </div>

                {/* Responsive Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProjects.map((project, idx) => {
                        const hasLive = project.liveUrl && project.liveUrl !== '#';
                        const hasGithub = project.githubUrl && project.githubUrl !== '#';
                        return (
                            <motion.article
                                key={project.slug}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.04 }}
                                className="group rounded-3xl border overflow-hidden flex flex-col hover:border-primary-500/40 transition-all shadow-sm hover:shadow-xl"
                                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                            >
                                <button
                                    type="button"
                                    onClick={() => setSelectedProject(project)}
                                    className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900 text-left"
                                    aria-label={`Preview ${project.title}`}
                                >
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1">
                                        {project.status === 'Private / Academic' && <Lock size={10} />}
                                        {project.status}
                                    </span>
                                </button>

                                <div className="p-6 flex flex-col flex-1">
                                    <div className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                                        {project.year} · {project.category === 'systems' ? 'System' : project.category === 'websites' ? 'Website' : 'Prototype'}
                                    </div>
                                    <h2 className="text-xl font-black mb-2 group-hover:text-primary-500 transition-colors" style={{ color: 'var(--text-main)' }}>
                                        <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                                    </h2>
                                    <p className="text-sm leading-relaxed mb-4 line-clamp-3 flex-1" style={{ color: 'var(--text-muted)' }}>
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-1.5 mb-5">
                                        {project.tags.slice(0, 3).map((tag) => (
                                            <span
                                                key={tag}
                                                className="text-[11px] px-2.5 py-0.5 rounded-full border"
                                                style={{ borderColor: 'var(--border-main)', color: 'var(--text-muted)', backgroundColor: 'var(--bg-main)' }}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: 'var(--border-main)' }}>
                                        <Link
                                            to={`/projects/${project.slug}`}
                                            className="text-xs font-bold uppercase tracking-wider text-primary-500 hover:text-primary-400 inline-flex items-center gap-1.5"
                                        >
                                            Case Study <ArrowRight size={14} />
                                        </Link>

                                        <div className="flex items-center gap-2">
                                            {hasGithub && (
                                                <a
                                                    href={normalizeExternalUrl(project.githubUrl)}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`${project.title} GitHub repository`}
                                                    className="w-8 h-8 rounded-lg border flex items-center justify-center hover:border-primary-500 hover:text-primary-500 transition-colors"
                                                    style={{ borderColor: 'var(--border-main)', color: 'var(--text-muted)' }}
                                                >
                                                    <Github size={15} />
                                                </a>
                                            )}
                                            {hasLive && (
                                                <a
                                                    href={normalizeExternalUrl(project.liveUrl)}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`Open ${project.title} live site`}
                                                    className="w-8 h-8 rounded-lg bg-primary-600 text-white flex items-center justify-center hover:bg-primary-700 transition-colors"
                                                >
                                                    <ExternalLink size={15} />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

                {filteredProjects.length === 0 && (
                    <div className="py-20 text-center">
                        <h3 className="text-xl font-black mb-2" style={{ color: 'var(--text-main)' }}>No projects found</h3>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Try a different search term or category filter.</p>
                    </div>
                )}

                {/* CTA */}
                <div
                    className="mt-20 text-center p-10 md:p-16 rounded-3xl border"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                >
                    <h3 className="text-2xl md:text-4xl font-black mb-4" style={{ color: 'var(--text-main)' }}>
                        Have a project in mind?
                    </h3>
                    <p className="text-sm md:text-base max-w-lg mx-auto mb-8" style={{ color: 'var(--text-muted)' }}>
                        Let's talk scope, timeline, and the right stack for your goals.
                    </p>
                    <Link
                        to="/#contact"
                        className="px-8 py-4 bg-primary-600 text-white rounded-xl font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 hover:bg-primary-700 transition-colors"
                    >
                        Start a Conversation <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProjectsPage;
