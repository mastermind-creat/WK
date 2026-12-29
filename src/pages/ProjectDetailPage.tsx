import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    CheckCircle2,
    ExternalLink,
    Github,
    Lock,
    MessageCircle,
    User,
    Wrench,
} from 'lucide-react';
import { projects } from '../data/portfolio';
import { buildWhatsAppUrl, normalizeExternalUrl } from '../utils/contact';

const ProjectDetailPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const projectIndex = projects.findIndex((p) => p.slug === slug);

    if (projectIndex === -1) {
        return <Navigate to="/projects" replace />;
    }

    const project = projects[projectIndex];
    const prevProject = projects[(projectIndex - 1 + projects.length) % projects.length];
    const nextProject = projects[(projectIndex + 1) % projects.length];

    const hasLive = project.liveUrl && project.liveUrl !== '#';
    const hasGithub = project.githubUrl && project.githubUrl !== '#';

    return (
        <div className="min-h-screen pt-28 md:pt-36 pb-20" style={{ backgroundColor: 'var(--bg-main)' }}>
            <Helmet>
                <title>{project.title} – Case Study | Wambia Kennedy</title>
                <meta name="description" content={project.description} />
            </Helmet>

            <div className="container-custom">
                {/* Back Navigation */}
                <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary-500 hover:text-primary-400 transition-colors mb-8"
                >
                    <ArrowLeft size={16} /> Back to Projects
                </Link>

                {/* Hero Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16"
                >
                    <div className="lg:col-span-6 space-y-6">
                        <div className="flex flex-wrap items-center gap-3">
                            <span
                                className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                                    project.status === 'Live'
                                        ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                                        : project.status === 'Prototype'
                                          ? 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                                          : 'bg-zinc-500/10 text-zinc-500 border-zinc-500/20'
                                }`}
                            >
                                {project.status === 'Private / Academic' && <Lock size={11} className="inline mr-1 -mt-0.5" />}
                                {project.status}
                            </span>
                            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                                {project.category === 'systems' ? 'Live System' : project.category === 'websites' ? 'Website' : 'Prototype'}
                            </span>
                        </div>

                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight" style={{ color: 'var(--text-main)' }}>
                            {project.title}
                        </h1>

                        <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                            {project.description}
                        </p>

                        {/* Meta Row */}
                        <div
                            className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-6 border-y"
                            style={{ borderColor: 'var(--border-main)' }}
                        >
                            <div>
                                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                                    <Calendar size={12} className="text-primary-500" /> Year
                                </div>
                                <div className="text-sm font-bold" style={{ color: 'var(--text-main)' }}>{project.year}</div>
                            </div>
                            <div className="col-span-1 sm:col-span-2">
                                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                                    <User size={12} className="text-primary-500" /> Role
                                </div>
                                <div className="text-sm font-bold" style={{ color: 'var(--text-main)' }}>{project.role}</div>
                            </div>
                        </div>

                        {/* Tech Stack */}
                        <div>
                            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
                                <Wrench size={12} className="text-primary-500" /> Tech Stack
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-3.5 py-1.5 rounded-full text-xs font-bold border"
                                        style={{
                                            backgroundColor: 'var(--bg-surface)',
                                            borderColor: 'var(--border-main)',
                                            color: 'var(--text-main)',
                                        }}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Action Links */}
                        <div className="flex flex-wrap gap-3 pt-2">
                            {hasLive && (
                                <a
                                    href={normalizeExternalUrl(project.liveUrl)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-primary-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/20"
                                >
                                    Visit Live Site <ExternalLink size={15} />
                                </a>
                            )}
                            {hasGithub && (
                                <a
                                    href={normalizeExternalUrl(project.githubUrl)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border text-xs font-bold uppercase tracking-wider hover:border-primary-500 transition-colors"
                                    style={{
                                        backgroundColor: 'var(--bg-surface)',
                                        borderColor: 'var(--border-main)',
                                        color: 'var(--text-main)',
                                    }}
                                >
                                    View Source <Github size={15} />
                                </a>
                            )}
                            <a
                                href={buildWhatsAppUrl(`Hi Wambia! I viewed your ${project.title} case study and would like to discuss a similar project.`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border text-xs font-bold uppercase tracking-wider hover:border-emerald-500 hover:text-emerald-500 transition-colors"
                                style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-main)',
                                    color: 'var(--text-main)',
                                }}
                            >
                                Discuss Similar Build <MessageCircle size={15} />
                            </a>
                        </div>
                    </div>

                    {/* Preview Screenshot */}
                    <div className="lg:col-span-6">
                        <div
                            className="rounded-3xl overflow-hidden border shadow-2xl"
                            style={{ borderColor: 'var(--border-main)', backgroundColor: 'var(--bg-surface)' }}
                        >
                            <img
                                src={project.image}
                                alt={`${project.title} preview`}
                                className="w-full aspect-[16/10] object-cover"
                            />
                        </div>
                        {!hasLive && !hasGithub && (
                            <p className="mt-4 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                                This project is private or was developed for academic demonstration. Reach out directly if you would like a guided walkthrough.
                            </p>
                        )}
                    </div>
                </motion.div>

                {/* Case Study Body */}
                <div className="grid md:grid-cols-3 gap-6 mb-16">
                    <div
                        className="p-7 md:p-8 rounded-3xl border space-y-3"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                    >
                        <div className="text-xs font-black uppercase tracking-widest text-primary-500">01 · The Challenge</div>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                            {project.challenge}
                        </p>
                    </div>

                    <div
                        className="p-7 md:p-8 rounded-3xl border space-y-3"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                    >
                        <div className="text-xs font-black uppercase tracking-widest text-primary-500">02 · The Approach</div>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                            {project.solution}
                        </p>
                    </div>

                    <div
                        className="p-7 md:p-8 rounded-3xl border space-y-3"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                    >
                        <div className="text-xs font-black uppercase tracking-widest text-primary-500">03 · Outcomes</div>
                        <ul className="space-y-2.5">
                            {project.outcomes.map((outcome) => (
                                <li key={outcome} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-main)' }}>
                                    <CheckCircle2 size={16} className="text-primary-500 shrink-0 mt-0.5" />
                                    <span>{outcome}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Prev / Next Navigation */}
                <div
                    className="grid sm:grid-cols-2 gap-4 pt-10 border-t"
                    style={{ borderColor: 'var(--border-main)' }}
                >
                    <Link
                        to={`/projects/${prevProject.slug}`}
                        className="group p-6 rounded-2xl border hover:border-primary-500/50 transition-colors flex items-center gap-4"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                    >
                        <ArrowLeft size={20} className="text-primary-500 group-hover:-translate-x-1 transition-transform shrink-0" />
                        <div className="min-w-0">
                            <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Previous Project</div>
                            <div className="font-bold truncate" style={{ color: 'var(--text-main)' }}>{prevProject.title}</div>
                        </div>
                    </Link>

                    <Link
                        to={`/projects/${nextProject.slug}`}
                        className="group p-6 rounded-2xl border hover:border-primary-500/50 transition-colors flex items-center justify-end gap-4 text-right"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                    >
                        <div className="min-w-0">
                            <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Next Project</div>
                            <div className="font-bold truncate" style={{ color: 'var(--text-main)' }}>{nextProject.title}</div>
                        </div>
                        <ArrowRight size={20} className="text-primary-500 group-hover:translate-x-1 transition-transform shrink-0" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetailPage;
