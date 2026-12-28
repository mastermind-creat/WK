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

    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);

    const sokomtaa = projects[0];
    const lms = projects[1];

    return (
        <section
            ref={containerRef}
            id="home"
            className="relative lg:min-h-[min(100svh,880px)] xl:min-h-[min(100svh,920px)] flex items-start lg:items-center overflow-x-clip pt-28 sm:pt-32 md:pt-36 lg:pt-36 pb-14 sm:pb-20 lg:pb-16"
            style={{ backgroundColor: 'var(--bg-main)' }}
        >
            {/* Subtle Parallax Background Layers */}
            <motion.div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" style={{ y: bgY }}>
                <motion.div
                    className="absolute -top-10 -left-16 w-72 sm:w-96 h-72 sm:h-96 bg-primary-600/15 rounded-full blur-[110px]"
                    animate={{ scale: [1, 1.12, 1], opacity: [0.3, 0.48, 0.3] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute bottom-0 -right-16 w-80 sm:w-[460px] h-80 sm:h-[460px] bg-rose-500/10 rounded-full blur-[130px]"
                    animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.38, 0.2] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(var(--border-subtle)_1px,transparent_1px),linear-gradient(90deg,var(--border-subtle)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_55%_at_50%_45%,#000_65%,transparent_100%)] opacity-30" />
            </motion.div>

            <div className="container-custom relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-10 xl:gap-14 items-center">
                    {/* Content Column */}
                    <motion.div
                        className="lg:col-span-7 text-center lg:text-left"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {/* Availability Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border mb-5 sm:mb-6"
                            style={{ borderColor: 'var(--border-main)' }}
                        >
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                            <span className="text-[11px] font-bold uppercase tracking-wider text-primary-500">
                                Available for Projects & Roles
                            </span>
                        </div>

                        {/* Fluid Responsive Heading */}
                        <h1 className="mb-5 sm:mb-6 max-w-2xl mx-auto lg:mx-0 text-[clamp(2rem,4.3vw,3.6rem)] leading-[1.03] tracking-tight">
                            <span
                                className="block font-black leading-[1.05] tracking-tight mb-1"
                                style={{ color: 'var(--text-main)' }}
                            >
                                Engineering
                            </span>
                            <span className="block font-black leading-[1.03] tracking-tight gradient-text text-[clamp(2.35rem,5.2vw,4.5rem)]">
                                Digital Excellence
                            </span>
                        </h1>

                        {/* Description */}
                        <p
                            className="text-sm sm:text-base lg:text-lg mb-7 max-w-xl mx-auto lg:mx-0 leading-relaxed"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            I'm <span className="font-bold text-primary-500">{profile.name}</span>, a{' '}
                            <span className="font-semibold" style={{ color: 'var(--text-main)' }}>
                                full-stack web developer & graphic designer
                            </span>{' '}
                            in {profile.location} building fast web apps, custom software, and memorable brand identities.
                        </p>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3">
                            <a
                                href="#contact"
                                className="group px-6 py-3.5 bg-primary-600 text-white font-bold text-xs sm:text-[13px] uppercase tracking-wider rounded-xl shadow-lg shadow-primary-600/20 hover:bg-primary-700 transition-colors whitespace-nowrap inline-flex items-center justify-center gap-2"
                            >
                                Start a Project
                                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                            </a>

                            <Link
                                to="/projects"
                                className="group px-6 py-3.5 glass font-bold text-xs sm:text-[13px] uppercase tracking-wider rounded-xl hover:border-primary-500/50 transition-colors whitespace-nowrap inline-flex items-center justify-center gap-2"
                                style={{ color: 'var(--text-main)' }}
                            >
                                View Projects
                                <Sparkles size={15} className="text-primary-500 group-hover:rotate-12 transition-transform" />
                            </Link>

                            <button
                                type="button"
                                onClick={downloadVCard}
                                className="px-5 py-3.5 rounded-xl border font-bold text-xs sm:text-[13px] uppercase tracking-wider hover:border-primary-500/50 transition-colors whitespace-nowrap inline-flex items-center justify-center gap-2"
                                style={{
                                    borderColor: 'var(--border-main)',
                                    color: 'var(--text-muted)',
                                    backgroundColor: 'var(--bg-surface)',
                                }}
                            >
                                <UserPlus size={15} /> Save Contact
                            </button>
                        </div>

                        {/* Stats Row */}
                        <div
                            className="grid grid-cols-3 gap-3 sm:gap-6 mt-9 sm:mt-11 pt-6 sm:pt-7 border-t max-w-xl mx-auto lg:mx-0"
                            style={{ borderColor: 'var(--border-main)' }}
                        >
                            {[
                                { icon: Code, label: 'Shipped Systems', value: `${projects.length}+` },
                                { icon: Award, label: 'Awards & Certs', value: `${profile.awards.length}` },
                                { icon: Briefcase, label: 'Years Designing', value: '5+' },
                            ].map((stat) => (
                                <div key={stat.label} className="text-center lg:text-left min-w-0">
                                    <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 mx-auto lg:mx-0 mb-1.5 text-primary-500" />
                                    <div
                                        className="text-xl sm:text-2xl xl:text-3xl font-black tabular-nums mb-0.5 leading-none"
                                        style={{ color: 'var(--text-main)' }}
                                    >
                                        {stat.value}
                                    </div>
                                    <div
                                        className="text-[10px] sm:text-xs font-bold uppercase tracking-wide leading-tight"
                                        style={{ color: 'var(--text-muted)' }}
                                    >
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Visual Column - Contained, Non-Overlapping Featured Case Studies */}
                    <motion.div
                        className="lg:col-span-5 w-full max-w-lg mx-auto lg:max-w-none relative"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.75, delay: 0.12 }}
                    >
                        <div className="relative space-y-4">
                            <div className="absolute -inset-4 bg-primary-600/10 blur-[70px] rounded-full pointer-events-none" />

                            {/* Primary Featured Card: Sokomtaa */}
                            <Link
                                to={`/projects/${sokomtaa.slug}`}
                                className="block relative z-10 glass rounded-3xl p-5 sm:p-6 xl:p-7 shadow-premium border transition-transform hover:-translate-y-1"
                                style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-main)',
                                }}
                            >
                                <div className="flex items-start justify-between gap-3 mb-4">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary-600 to-rose-600 flex items-center justify-center text-white shadow-lg shrink-0">
                                            <ShoppingBag size={22} />
                                        </div>
                                        <div className="min-w-0">
                                            <h3
                                                className="text-lg sm:text-xl font-black tracking-tight truncate"
                                                style={{ color: 'var(--text-main)' }}
                                            >
                                                {sokomtaa.title}
                                            </h3>
                                            <div className="flex items-center gap-1.5">
                                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" />
                                                <span
                                                    className="text-[11px] font-bold uppercase tracking-wider truncate"
                                                    style={{ color: 'var(--text-muted)' }}
                                                >
                                                    Live · Marketplace
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <span
                                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border shrink-0 whitespace-nowrap"
                                        style={{
                                            backgroundColor: 'var(--bg-elevated)',
                                            borderColor: 'var(--primary-main)',
                                            color: 'var(--text-main)',
                                        }}
                                    >
                                        <Award className="w-3 h-3 text-primary-500" />
                                        2nd Place
                                    </span>
                                </div>

                                <p
                                    className="text-xs sm:text-sm leading-relaxed mb-4"
                                    style={{ color: 'var(--text-muted)' }}
                                >
                                    {sokomtaa.description}
                                </p>

                                <div className="flex flex-wrap gap-1.5 mb-5">
                                    {sokomtaa.tags.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border"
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
                                    className="flex items-center justify-between gap-2 pt-3.5 border-t text-xs font-bold"
                                    style={{ borderColor: 'var(--border-main)' }}
                                >
                                    <span className="text-primary-500 inline-flex items-center gap-1.5">
                                        Read Case Study <ArrowRight size={14} />
                                    </span>
                                    <span className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                                        2026 TVET Fair
                                    </span>
                                </div>
                            </Link>

                            {/* Secondary Featured Card: Masomo Bora LMS */}
                            <Link
                                to={`/projects/${lms.slug}`}
                                className="flex items-center justify-between gap-3 relative z-10 glass rounded-2xl p-4 sm:p-5 shadow-lg border transition-transform hover:-translate-y-0.5 xl:ml-5"
                                style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-main)',
                                }}
                            >
                                <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-primary-600 flex items-center justify-center text-white shrink-0">
                                        <GraduationCap size={20} />
                                    </div>
                                    <div className="min-w-0">
                                        <h4
                                            className="text-sm sm:text-base font-black truncate"
                                            style={{ color: 'var(--text-main)' }}
                                        >
                                            {lms.title}
                                        </h4>
                                        <p
                                            className="text-[11px] font-medium truncate"
                                            style={{ color: 'var(--text-muted)' }}
                                        >
                                            React · Laravel · Live
                                        </p>
                                    </div>
                                </div>
                                <ArrowRight size={16} className="text-primary-500 shrink-0" />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
