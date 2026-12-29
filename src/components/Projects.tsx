import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, Sparkles, ArrowRight } from 'lucide-react';
import { projects, type Project } from '../data/portfolio';
import { normalizeExternalUrl } from '../utils/contact';

type FilterId = 'all' | Project['category'];

const FILTER_LABELS: { id: FilterId; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'systems', label: 'Systems' },
    { id: 'websites', label: 'Websites' },
    { id: 'prototypes', label: 'Prototypes' },
];

const hasRealUrl = (url: string) => Boolean(url && url.trim() !== '' && url.trim() !== '#');

const getDisplayDomain = (project: Project) => {
    const candidate = hasRealUrl(project.liveUrl)
        ? project.liveUrl
        : hasRealUrl(project.githubUrl)
          ? project.githubUrl
          : '';
    if (!candidate) return 'private-preview';
    try {
        return new URL(normalizeExternalUrl(candidate)).hostname.replace(/^www\./, '');
    } catch {
        return candidate.replace(/^https?:\/\//, '').split('/')[0];
    }
};

interface BrowserFrameProps {
    project: Project;
    eager?: boolean;
}

const BrowserFrame = ({ project, eager = false }: BrowserFrameProps) => {
    const viewportRef = useRef<HTMLDivElement>(null);
    const imgRef = useRef<HTMLImageElement>(null);
    const [scrollDistance, setScrollDistance] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    const measureOverflow = () => {
        const viewport = viewportRef.current;
        const img = imgRef.current;
        if (!viewport || !img || !img.naturalWidth || !img.naturalHeight) {
            setScrollDistance(0);
            return;
        }
        const frameRatio = 10 / 16;
        const naturalRatio = img.naturalHeight / img.naturalWidth;
        if (naturalRatio > frameRatio + 0.01) {
            const renderedHeight = viewport.clientWidth * naturalRatio;
            const overflow = Math.max(0, Math.round(renderedHeight - viewport.clientHeight));
            setScrollDistance(overflow);
        } else {
            setScrollDistance(0);
        }
    };

    const canScroll = scrollDistance > 4;
    const domain = getDisplayDomain(project);

    return (
        <Link
            to={`/projects/${project.slug}`}
            aria-label={`View ${project.title} case study`}
            className="block w-full rounded-t-[inherit] overflow-hidden border-b"
            style={{ borderColor: 'var(--border-main)' }}
            onMouseEnter={() => {
                measureOverflow();
                setIsHovered(true);
            }}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Simple Browser Top Bar */}
            <div
                className="flex items-center gap-3 px-3.5 py-2 border-b"
                style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-main)',
                }}
            >
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div
                    className="flex-1 min-w-0 rounded-md px-2.5 py-0.5 text-[11px] font-mono truncate border"
                    style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-main)',
                        color: 'var(--text-muted)',
                    }}
                >
                    {domain}
                </div>
            </div>

            {/* Clean 16:10 Screenshot (zero overlays, text, or gradients on top) */}
            <div
                ref={viewportRef}
                className="relative w-full aspect-[16/10] overflow-hidden bg-zinc-950"
            >
                <img
                    ref={imgRef}
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    loading={eager ? 'eager' : 'lazy'}
                    onLoad={measureOverflow}
                    className={
                        canScroll
                            ? 'w-full h-auto min-h-full block object-left-top will-change-transform'
                            : 'w-full h-full block object-cover object-left-top'
                    }
                    style={
                        canScroll
                            ? {
                                  transform: isHovered
                                      ? `translate3d(0, -${scrollDistance}px, 0)`
                                      : 'translate3d(0, 0, 0)',
                                  transition: `transform ${Math.min(4.2, Math.max(1.8, scrollDistance / 110)).toFixed(2)}s ease-in-out`,
                              }
                            : undefined
                    }
                />
            </div>
        </Link>
    );
};

interface ProjectLinksProps {
    project: Project;
}

const ProjectLinks = ({ project }: ProjectLinksProps) => {
    const showLive = hasRealUrl(project.liveUrl);
    const showCode = hasRealUrl(project.githubUrl);

    if (!showLive && !showCode) return null;

    return (
        <div className="flex flex-wrap items-center gap-2.5 pt-1 mt-auto">
            {showLive && (
                <a
                    href={normalizeExternalUrl(project.liveUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#FF5A36] to-[#FF8C42] text-white text-xs font-bold shadow-sm hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                    <ExternalLink size={14} />
                    Live site
                </a>
            )}
            {showCode && (
                <a
                    href={normalizeExternalUrl(project.githubUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-bold hover:border-primary-500 transition-colors whitespace-nowrap"
                    style={{
                        borderColor: 'var(--border-main)',
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-main)',
                    }}
                >
                    <Github size={14} />
                    Code
                </a>
            )}
        </div>
    );
};

const Projects = () => {
    const [activeFilter, setActiveFilter] = useState<FilterId>('all');
    const [showAll, setShowAll] = useState(false);

    const sortedProjects = useMemo(
        () =>
            [...projects].sort(
                (a, b) => a.priority - b.priority || Number(b.year) - Number(a.year)
            ),
        []
    );

    const availableTabs = useMemo(
        () =>
            FILTER_LABELS.filter(
                (tab) =>
                    tab.id === 'all' ||
                    sortedProjects.some((project) => project.category === tab.id)
            ),
        [sortedProjects]
    );

    const filteredProjects = useMemo(
        () =>
            activeFilter === 'all'
                ? sortedProjects
                : sortedProjects.filter((project) => project.category === activeFilter),
        [activeFilter, sortedProjects]
    );

    // Sokomtaa is featured whenever present; otherwise first project in the filtered list is featured only on "all"
    const featuredProject =
        activeFilter === 'all'
            ? filteredProjects.find((p) => p.slug === 'sokomtaa') ?? filteredProjects[0] ?? null
            : filteredProjects.find((p) => p.slug === 'sokomtaa') ?? null;

    const otherProjects = featuredProject
        ? filteredProjects.filter((p) => p.slug !== featuredProject.slug)
        : filteredProjects;

    // Show 4 projects total by default (featured + 3 others, or 4 when no featured card)
    const defaultOtherLimit = featuredProject ? 3 : 4;
    const visibleOtherProjects = showAll
        ? otherProjects
        : otherProjects.slice(0, defaultOtherLimit);
    const hasMore = otherProjects.length > defaultOtherLimit;

    return (
        <section
            id="projects"
            className="section-padding relative overflow-hidden"
            style={{ backgroundColor: 'var(--bg-main)' }}
        >
            <div className="container-custom relative z-10">
                {/* Section Heading */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
                    <motion.div
                        className="max-w-2xl"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-600/10 border border-primary-500/20 mb-4 font-bold text-[11px] uppercase tracking-wider text-primary-500">
                            <Sparkles size={14} />
                            <span>Selected Work</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-3 tracking-tight">
                            Featured <span className="gradient-text">Projects</span>
                        </h2>
                        <p
                            className="text-sm md:text-base leading-relaxed"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            A curated selection of live web apps, business websites, and full-stack systems — click any project to read the case study.
                        </p>
                    </motion.div>

                    <Link
                        to="/projects"
                        className="group flex items-center gap-3 text-xs md:text-sm font-bold uppercase tracking-wider text-primary-500 hover:text-primary-400 transition-colors shrink-0"
                    >
                        View All Projects
                        <span className="w-10 h-10 rounded-full border border-primary-500/30 flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                            <ArrowRight
                                size={17}
                                className="group-hover:text-white transition-colors"
                            />
                        </span>
                    </Link>
                </div>

                {/* Filter Tabs (empty tabs hidden automatically) */}
                <div
                    role="tablist"
                    aria-label="Filter projects by category"
                    className="flex flex-wrap items-center gap-2 mb-8 md:mb-10"
                >
                    {availableTabs.map((tab) => {
                        const isActive = activeFilter === tab.id;
                        const count =
                            tab.id === 'all'
                                ? sortedProjects.length
                                : sortedProjects.filter((p) => p.category === tab.id).length;

                        return (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => {
                                    setActiveFilter(tab.id);
                                    setShowAll(false);
                                }}
                                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-colors ${
                                    isActive
                                        ? 'bg-gradient-to-r from-[#FF5A36] to-[#FF8C42] border-transparent text-white shadow-sm'
                                        : 'hover:border-primary-500/50'
                                }`}
                                style={
                                    isActive
                                        ? undefined
                                        : {
                                              backgroundColor: 'var(--bg-surface)',
                                              borderColor: 'var(--border-main)',
                                              color: 'var(--text-muted)',
                                          }
                                }
                            >
                                {tab.label}
                                <span className={`ml-1.5 tabular-nums ${isActive ? 'text-white/85' : 'opacity-65'}`}>
                                    ({count})
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Featured Project (Sokomtaa) — Desktop: 60% screenshot left / 40% details right; Mobile: stacked */}
                {featuredProject && (
                    <motion.article
                        key={featuredProject.slug}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="rounded-3xl border overflow-hidden mb-6 md:mb-8 grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-sm hover:border-primary-500/40 transition-colors"
                        style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-main)',
                        }}
                    >
                        <div className="lg:col-span-7 flex flex-col">
                            <BrowserFrame project={featuredProject} eager />
                        </div>

                        <div className="lg:col-span-5 p-6 md:p-8 flex flex-col gap-4 justify-center">
                            <div
                                className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider"
                                style={{ color: 'var(--text-muted)' }}
                            >
                                <span className="text-primary-500">Featured</span>
                                <span aria-hidden="true">·</span>
                                <span>{featuredProject.status}</span>
                                <span aria-hidden="true">·</span>
                                <span>{featuredProject.year}</span>
                            </div>

                            <h3 className="text-2xl md:text-3xl font-black tracking-tight">
                                <Link
                                    to={`/projects/${featuredProject.slug}`}
                                    className="hover:text-primary-500 transition-colors"
                                    style={{ color: 'var(--text-main)' }}
                                >
                                    {featuredProject.title}
                                </Link>
                            </h3>

                            <p
                                className="text-sm md:text-base leading-relaxed line-clamp-2"
                                style={{ color: 'var(--text-muted)' }}
                            >
                                {featuredProject.description}
                            </p>

                            <div className="flex flex-wrap gap-1.5">
                                {featuredProject.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-2.5 py-1 rounded-full border text-[11px] font-semibold"
                                        style={{
                                            backgroundColor: 'var(--bg-elevated)',
                                            borderColor: 'var(--border-main)',
                                            color: 'var(--text-main)',
                                        }}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <ProjectLinks project={featuredProject} />
                        </div>
                    </motion.article>
                )}

                {/* Other Projects Grid — Equal-height: 3 cols desktop, 2 tablet, 1 mobile */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 items-stretch">
                    {visibleOtherProjects.map((project, idx) => (
                        <motion.article
                            key={project.slug}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: Math.min(idx * 0.04, 0.24) }}
                            className="h-full rounded-3xl border overflow-hidden flex flex-col shadow-sm hover:border-primary-500/40 transition-colors"
                            style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-main)',
                            }}
                        >
                            <BrowserFrame project={project} />

                            <div className="p-5 md:p-6 flex flex-col flex-1 gap-3.5">
                                <div
                                    className="text-[11px] font-bold uppercase tracking-wider"
                                    style={{ color: 'var(--text-muted)' }}
                                >
                                    {project.status} · {project.year}
                                </div>

                                <h3 className="text-lg md:text-xl font-black tracking-tight leading-snug">
                                    <Link
                                        to={`/projects/${project.slug}`}
                                        className="hover:text-primary-500 transition-colors"
                                        style={{ color: 'var(--text-main)' }}
                                    >
                                        {project.title}
                                    </Link>
                                </h3>

                                <p
                                    className="text-sm leading-relaxed line-clamp-2"
                                    style={{ color: 'var(--text-muted)' }}
                                >
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-1.5">
                                    {project.tags.slice(0, 4).map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2.5 py-0.5 rounded-full border text-[10px] font-semibold"
                                            style={{
                                                backgroundColor: 'var(--bg-elevated)',
                                                borderColor: 'var(--border-main)',
                                                color: 'var(--text-main)',
                                            }}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <ProjectLinks project={project} />
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Show All / Show Fewer Toggle */}
                {hasMore && (
                    <div className="mt-10 text-center">
                        <button
                            type="button"
                            onClick={() => setShowAll((prev) => !prev)}
                            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl border font-bold text-xs md:text-sm uppercase tracking-wider hover:border-primary-500 transition-colors"
                            style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-main)',
                                color: 'var(--text-main)',
                            }}
                        >
                            {showAll ? 'Show fewer projects' : `Show all projects (${filteredProjects.length})`}
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Projects;
