import { motion } from 'framer-motion';
import { Code, Server, Database, Palette, Cpu, type LucideIcon } from 'lucide-react';
import { skills, techStack } from '../data/portfolio';

const RADIUS = 22;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const Skills = () => {
    const iconMap: Record<string, LucideIcon> = {
        code: Code,
        server: Server,
        database: Database,
        palette: Palette
    };

    const getIconUrl = (slug: string) => {
        const slugMap: Record<string, string> = {
            react: 'react',
            vuejs: 'vuedotjs',
            'node-js': 'nodedotjs',
            tailwindcss: 'tailwindcss',
            php: 'php',
            laravel: 'laravel',
            docker: 'docker',
            'git-alt': 'git'
        };
        return `https://cdn.simpleicons.org/${slugMap[slug] || slug}`;
    };

    return (
        <section id="skills" className="section-padding relative overflow-hidden" style={{ backgroundColor: 'var(--bg-main)' }}>
            <div className="container-custom relative z-10">
                <motion.div
                    className="text-center mb-10 md:mb-14"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border mb-4"
                        style={{ borderColor: 'var(--border-main)' }}
                    >
                        <Cpu className="w-3.5 h-3.5 text-primary-500" />
                        <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                            Tech Stack
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black gradient-text">Technical Proficiency</h2>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
                    {skills.map((category, idx) => {
                        const IconComponent = iconMap[category.icon] || Code;
                        return (
                            <motion.div
                                key={category.category}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.08 }}
                            >
                                <div
                                    className="glass rounded-3xl p-5 border hover:border-primary-500/30 transition-colors h-full flex flex-col"
                                    style={{ borderColor: 'var(--border-main)' }}
                                >
                                    <div className="flex items-center gap-2.5 mb-5 pb-3 border-b" style={{ borderColor: 'var(--border-main)' }}>
                                        <div className="w-8 h-8 rounded-lg bg-primary-600/10 flex items-center justify-center text-primary-500">
                                            <IconComponent size={16} />
                                        </div>
                                        <h3 className="text-xs font-black uppercase tracking-wider" style={{ color: 'var(--text-main)' }}>
                                            {category.category}
                                        </h3>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 flex-1 content-center">
                                        {category.items.map((skill, skillIdx) => (
                                            <div key={skill.name} className="flex flex-col items-center text-center gap-2">
                                                <div className="relative w-14 h-14">
                                                    <svg viewBox="0 0 56 56" className="w-full h-full -rotate-90" aria-hidden="true">
                                                        <circle
                                                            cx="28"
                                                            cy="28"
                                                            r={RADIUS}
                                                            stroke="currentColor"
                                                            strokeWidth="3"
                                                            fill="transparent"
                                                            className="text-black/10 dark:text-white/10"
                                                        />
                                                        <motion.circle
                                                            cx="28"
                                                            cy="28"
                                                            r={RADIUS}
                                                            stroke="currentColor"
                                                            strokeWidth="3"
                                                            fill="transparent"
                                                            strokeLinecap="round"
                                                            strokeDasharray={CIRCUMFERENCE}
                                                            initial={{ strokeDashoffset: CIRCUMFERENCE }}
                                                            whileInView={{
                                                                strokeDashoffset: CIRCUMFERENCE - (skill.level / 100) * CIRCUMFERENCE
                                                            }}
                                                            viewport={{ once: true }}
                                                            transition={{ duration: 1.1, delay: 0.1 + skillIdx * 0.08, ease: "easeOut" }}
                                                            className="text-primary-500"
                                                        />
                                                    </svg>
                                                    <div className="absolute inset-0 flex items-center justify-center">
                                                        <span className="text-[11px] font-black" style={{ color: 'var(--text-main)' }}>
                                                            {skill.level}%
                                                        </span>
                                                    </div>
                                                </div>

                                                <span className="text-[11px] font-semibold leading-tight" style={{ color: 'var(--text-muted)' }}>
                                                    {skill.name}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Core Stack Strip */}
                <div className="max-w-4xl mx-auto">
                    <h3 className="text-center text-sm font-black uppercase tracking-widest mb-6" style={{ color: 'var(--text-muted)' }}>
                        Core Tools & Frameworks
                    </h3>
                    <div className="flex flex-wrap justify-center gap-3 md:gap-5">
                        {techStack.map((tech) => (
                            <motion.div
                                key={tech.name}
                                whileHover={{ y: -4 }}
                                className="glass px-4 py-3 rounded-2xl border flex flex-col items-center gap-2 hover:border-primary-500/40 transition-colors"
                                style={{ borderColor: 'var(--border-main)', backgroundColor: 'var(--bg-surface)' }}
                            >
                                <img
                                    src={getIconUrl(tech.icon)}
                                    alt={tech.name}
                                    loading="lazy"
                                    className="w-7 h-7 object-contain"
                                />
                                <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-main)' }}>
                                    {tech.name}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
