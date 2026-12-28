import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Briefcase, Code, Award, ArrowRight, Sparkles, ShoppingBag, GraduationCap, UserPlus } from 'lucide-react';
import { profile, projects } from '../data/portfolio';
import { useRef } from 'react';
import { downloadVCard } from '../utils/contact';

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

    const sokomtaa = projects[0];
    const lms = projects[1];

    return (
        <section
            ref={containerRef}
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
            style={{ backgroundColor: 'var(--bg-main)' }}
        >
            {/* Parallax Background Layers */}
            <motion.div className="absolute inset-0 z-0 pointer-events-none" style={{ y }}>
                <motion.div
                    className="absolute top-20 left-10 w-96 h-96 bg-primary-600/15 rounded-full blur-[120px]"
                    animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-[140px]"
                    animate={{ scale: [1.15, 1, 1.15], opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(var(--border-subtle)_1px,transparent_1px),linear-gradient(90deg,var(--border-subtle)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
            </motion.div>

            <motion.div className="container-custom relative z-10" style={{ opacity }}>
                <div className="flex flex-col lg:flex-row items-center justify-between gap-14 lg:gap-20">
                    {/* Content Column */}
                    <motion.div
                        className="flex-1 text-center lg:text-left max-w-3xl"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {/* Availability Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border mb-7"
                            style={{ borderColor: 'var(--border-main)' }}
                        >
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-xs font-bold uppercase tracking-wider text-primary-500">
                                Available for Projects & Roles
                            </span>
                        </div>

                        {/* Heading */}
                        <h1 className="mb-6">
                            <span
                                className="block text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black leading-[0.98] tracking-tight mb-2"
                                style={{ color: 'var(--text-main)' }}
                            >
                                Engineering
                            </span>
                            <span className="block text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-[0.98] tracking-tight gradient-text">
                                Digital Excellence
                            </span>
                        </h1>

                        {/* Description */}
                        <p
                            className="text-sm sm:text-base lg:text-xl mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            I'm <span className="font-bold text-primary-500">{profile.name}</span>, a{' '}
                            <span className="font-semibold" style={{ color: 'var(--text-main)' }}>
                                full-stack web developer & graphic designer
                            </span>{' '}
                            in {profile.location} building fast web apps, custom software, and memorable brand identities.
                        </p>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                            <a
                                href="#contact"
                                className="group px-7 py-3.5 bg-primary-600 text-white font-bold text-xs md:text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-primary-600/20 hover:bg-primary-700 transition-colors w-full sm:w-auto inline-flex items-center justify-center gap-2"
                            >
                                Start a Project
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </a>

                            <Link
                                to="/projects"
                                className="group px-7 py-3.5 glass font-bold text-xs md:text-sm uppercase tracking-wider rounded-xl hover:border-primary-500/50 transition-colors w-full sm:w-auto inline-flex items-center justify-center gap-2"
                                style={{ color: 'var(--text-main)' }}
                            >
                                View Projects
                                <Sparkles size={16} className="text-primary-500 group-hover:rotate-12 transition-transform" />
                            </Link>

                            <button
                                type="button"
                                onClick={downloadVCard}
                                className="px-5 py-3.5 rounded-xl border font-bold text-xs uppercase tracking-wider hover:border-primary-500/50 transition-colors w-full sm:w-auto inline-flex items-center justify-center gap-2"
                                style={{ borderColor: 'var(--border-main)', color: 'var(--text-muted)', backgroundColor: 'var(--bg-surface)' }}
                            >
                                <UserPlus size={15} /> Save Contact
                            </button>
                        </div>

                        {/* Stats Row */}
                        <div
                            className="grid grid-cols-3 gap-4 md:gap-6 mt-12 pt-8 border-t"
                            style={{ borderColor: 'var(--border-main)' }}
                        >
                            {[
                                { icon: Code, label: 'Shipped Systems', value: `${projects.length}+` },
                                { icon: Award, label: 'Awards & Certs', value: `${profile.awards.length}` },
                                { icon: Briefcase, label: 'Years Designing', value: '5+' },
                            ].map((stat) => (
                                <div key={stat.label} className="text-center lg:text-left">
                                    <stat.icon className="w-5 h-5 mx-auto lg:mx-0 mb-2 text-primary-500" />
                                    <div className="text-xl md:text-3xl font-black mb-0.5" style={{ color: 'var(--text-main)' }}>
                                        {stat.value}
                                    </div>
                                    <div className="text-[10px] md:text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Visual Column - Real Featured Case Studies */}
                    <motion.div
                        className="flex-1 w-full max-w-md lg:max-w-lg relative mt-6 lg:mt-0"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                    >
                        <div className="relative">
                            <div className="absolute inset-0 bg-primary-600/10 blur-[80px] rounded-full pointer-events-none" />

                            {/* Primary Featured Card: Sokomtaa */}
                            <Link
                                to={`/projects/${sokomtaa.slug}`}
                                className="block relative z-20 glass rounded-[2rem] p-7 md:p-8 shadow-premium border transition-transform hover:-translate-y-1"
                                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                            >
                                <div className="flex items-center justify-between gap-4 mb-5">
                                    <div className="flex items-center gap-3.5">
                                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-600 to-rose-600 flex items-center justify-center text-white shadow-lg">
                                            <ShoppingBag size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-black tracking-tight" style={{ color: 'var(--text-main)' }}>
                                                {sokomtaa.title}
                                            </h3>
                                            <div className="flex items-center gap-1.5">
                                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                                                <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                                                    Live · Marketplace
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <ArrowRight size={18} className="text-primary-500 shrink-0" />
                                </div>

                                <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-muted)' }}>
                                    {sokomtaa.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {sokomtaa.tags.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                                            style={{
                                                backgroundColor: 'var(--bg-elevated)',
                                                borderColor: 'var(--border-main)',
                                                color: 'var(--text-main)',
                                            }}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div
                                    className="flex items-center justify-between pt-4 border-t text-xs font-bold"
                                    style={{ borderColor: 'var(--border-main)' }}
                                >
                                    <span className="text-primary-500">Read Case Study</span>
                                    <span style={{ color: 'var(--text-muted)' }}>2026 TVET Fair · 2nd Place</span>
                                </div>
                            </Link>

                            {/* Secondary Featured Card: Masomo Bora LMS */}
                            <Link
                                to={`/projects/${lms.slug}`}
                                className="block mt-4 sm:mt-0 sm:absolute sm:-bottom-10 sm:-left-8 z-30 glass rounded-2xl p-4 shadow-xl border sm:w-64 hover:-translate-y-1 transition-transform"
                                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-primary-600 flex items-center justify-center text-white shrink-0">
                                        <GraduationCap size={20} />
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className="text-sm font-black truncate" style={{ color: 'var(--text-main)' }}>
                                            {lms.title}
                                        </h4>
                                        <p className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                                            React · Laravel · Live
                                        </p>
                                    </div>
                                </div>
                            </Link>

                            {/* Award Badge (High Contrast in Both Themes) */}
                            <div
                                className="hidden sm:flex items-center gap-2 absolute -top-5 -right-4 z-30 rounded-2xl px-4 py-2 shadow-xl border"
                                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--primary-main)' }}
                            >
                                <Award className="w-4 h-4 text-primary-500" />
                                <span className="text-[10px] font-black uppercase tracking-wider" style={{ color: 'var(--text-main)' }}>
                                    TVET Fair Winner
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
