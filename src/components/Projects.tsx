import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, ArrowRight, Sparkles, Layers } from 'lucide-react';
import { projects } from '../data/portfolio';
import { normalizeExternalUrl } from '../utils/contact';

const Projects = () => {
    const topProjects = projects.slice(0, 6);

    return (
        <section id="projects" className="section-padding relative overflow-hidden" style={{ backgroundColor: 'var(--bg-main)' }}>
            <div className="container-custom relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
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
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-4 tracking-tight">
                            Featured <span className="gradient-text">Projects</span>
                        </h2>
                        <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                            A curated selection of live web apps, business websites, and full-stack systems — click any project to read the case study.
                        </p>
                    </motion.div>

                    <Link
                        to="/projects"
                        className="group flex items-center gap-3 text-xs md:text-sm font-bold uppercase tracking-wider text-primary-500 hover:text-primary-400 transition-colors shrink-0"
                    >
                        View All Projects
                        <span className="w-10 h-10 rounded-full border border-primary-500/30 flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                            <ArrowRight size={17} className="group-hover:text-white transition-colors" />
                        </span>
                    </Link>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-6 auto-rows-[280px] md:auto-rows-[320px]">
                    {topProjects.map((project, idx) => {
                        const spans = [
                            "md:col-span-2 lg:col-span-8 lg:row-span-2",
                            "lg:col-span-4",
                            "lg:col-span-4",
                            "lg:col-span-4",
                            "lg:col-span-4",
                            "lg:col-span-4",
                        ];
                        const hasLive = project.liveUrl && project.liveUrl !== '#';
                        const hasGithub = project.githubUrl && project.githubUrl !== '#';

                        return (
                            <motion.div
                                key={project.slug}
                                className={`group relative rounded-3xl overflow-hidden border bg-zinc-900 ${spans[idx] || "lg:col-span-4"}`}
                                style={{ borderColor: 'var(--border-main)' }}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.06 }}
                            >
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    loading="lazy"
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-80"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/55 to-zinc-950/15" />

                                <div className="absolute inset-0 z-10 p-6 md:p-8 flex flex-col justify-end">
                                    <div className="flex items-center gap-2 mb-2.5">
                                        {idx === 0 ? <Layers className="text-primary-400" size={15} /> : <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />}
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/75">
                                            {project.status} · {project.year}
                                        </span>
                                    </div>

                                    <Link to={`/projects/${project.slug}`} className="group/title">
                                        <h3 className={`font-black tracking-tight text-white group-hover/title:text-primary-400 transition-colors mb-2 ${idx === 0 ? 'text-2xl md:text-4xl' : 'text-xl'}`}>
                                            {project.title}
                                        </h3>
                                    </Link>

                                    <p className={`text-white/75 leading-relaxed mb-5 line-clamp-2 ${idx === 0 ? 'max-w-xl text-sm md:text-base' : 'text-xs md:text-sm'}`}>
                                        {project.description}
                                    </p>

                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex flex-wrap gap-1.5">
                                            {project.tags.slice(0, 3).map((tag) => (
                                                <span key={tag} className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm text-[10px] font-bold text-white/90">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex items-center gap-2 shrink-0">
                                            {hasGithub && (
                                                <a
                                                    href={normalizeExternalUrl(project.githubUrl)}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`${project.title} source code on GitHub`}
                                                    className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-primary-600 hover:border-primary-600 transition-colors"
                                                >
                                                    <Github size={16} />
                                                </a>
                                            )}
                                            {hasLive && (
                                                <a
                                                    href={normalizeExternalUrl(project.liveUrl)}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`Open ${project.title} live site`}
                                                    className="w-9 h-9 rounded-xl bg-primary-600 flex items-center justify-center text-white hover:bg-primary-700 transition-colors"
                                                >
                                                    <ExternalLink size={16} />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Projects;
