import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDown, Rocket, Palette, Award } from 'lucide-react';
import { profile } from '../data/portfolio';
import { useRef } from 'react';

const SPARK_DOTS = [
    { top: '14%', left: '16%', size: 'w-1.5 h-1.5', opacity: 'opacity-70' },
    { top: '28%', left: '9%', size: 'w-1 h-1', opacity: 'opacity-45' },
    { top: '12%', right: '22%', size: 'w-1 h-1', opacity: 'opacity-55' },
    { top: '42%', right: '11%', size: 'w-1.5 h-1.5', opacity: 'opacity-65' },
    { bottom: '28%', left: '14%', size: 'w-1 h-1', opacity: 'opacity-50' },
    { bottom: '22%', right: '18%', size: 'w-1.5 h-1.5', opacity: 'opacity-50' },
];

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start'],
    });

    const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

    const stats = [
        { icon: Rocket, value: '101+', label: 'Shipped Systems' },
        { icon: Palette, value: '5+', label: 'Years Designing' },
        { icon: Award, value: String(profile.awards.length), label: 'Awards & Certifications' },
    ];

    return (
        <section
            ref={containerRef}
            id="home"
            className="relative min-h-[calc(100svh-74px)] flex flex-col justify-between overflow-x-clip pt-24 sm:pt-28 lg:pt-24 pb-6 sm:pb-8 bg-[var(--bg-main)] dark:bg-[#0a0908]"
        >
            {/* Ambient Background Glow (transform & opacity only) */}
            <motion.div
                aria-hidden="true"
                className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
                style={{ y: bgY }}
            >
                <div
                    className="hero-ring-pulse absolute top-[8%] right-[-8%] sm:right-[2%] w-[420px] sm:w-[620px] h-[420px] sm:h-[620px] rounded-full opacity-60 dark:opacity-100"
                    style={{
                        background:
                            'radial-gradient(circle, rgba(255,98,46,0.2) 0%, rgba(255,140,66,0.06) 42%, transparent 68%)',
                    }}
                />
                <div
                    className="absolute top-[22%] left-[-12%] w-[320px] sm:w-[460px] h-[320px] sm:h-[460px] rounded-full opacity-25 dark:opacity-45"
                    style={{
                        background:
                            'radial-gradient(circle, rgba(255,90,54,0.16) 0%, transparent 70%)',
                    }}
                />
                {/* Seamless bottom dissolve into About Me (zero hard edge) */}
                <div
                    className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
                    style={{
                        background:
                            'linear-gradient(to bottom, transparent 0%, var(--bg-main) 100%)',
                    }}
                />
            </motion.div>

            {/* Optional Subtle Availability Indicator Centered Below Navbar */}
            <div className="container-custom relative z-10 w-full flex justify-center mb-4 sm:mb-6 lg:mb-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 backdrop-blur-md">
                    <span className="relative flex h-2 w-2 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <span className="text-[11px] font-medium text-zinc-600 dark:text-zinc-300">
                        Available for projects &amp; roles
                    </span>
                </div>
            </div>

            {/* Main 2-Column Asymmetric Split */}
            <div className="container-custom relative z-10 w-full flex-1 flex items-center">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center w-full py-2 sm:py-4">
                    {/* 1. Left Column — Copy, CTAs & Metrics */}
                    <motion.div
                        className="lg:col-span-6 xl:col-span-6 text-center lg:text-left"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {/* Single Top Eyebrow Pill */}
                        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-black/[0.04] dark:bg-white/5 border border-black/10 dark:border-white/10 mb-5 sm:mb-6">
                            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#e04826] dark:text-[#FF7A45]">
                                Full-Stack Developer &amp; Designer
                            </span>
                        </div>

                        {/* Main Headline */}
                        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight mb-5 sm:mb-6 max-w-2xl mx-auto lg:mx-0">
                            <span className="block text-[#14110f] dark:text-white">
                                Engineering
                            </span>
                            <span className="block bg-gradient-to-r from-[#FF5A36] to-[#FF8C42] bg-clip-text text-transparent">
                                Digital Excellence.
                            </span>
                        </h1>

                        {/* Subheadline */}
                        <p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed mb-7 sm:mb-8">
                            Building fast, production-ready web apps and memorable digital brands from Kisumu, Kenya to the world.
                        </p>

                        {/* CTA Group */}
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8 sm:mb-10">
                            <a
                                href="#contact"
                                className="group inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF5A36] to-[#FF8C42] text-white font-semibold text-sm shadow-lg shadow-[#FF5A36]/20 hover:shadow-[0_0_28px_rgba(255,90,54,0.45)] transition-shadow whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C42] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-main)]"
                            >
                                Start a Project
                                <ArrowUpRight
                                    size={16}
                                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                                />
                            </a>

                            <Link
                                to="/projects"
                                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-black/[0.04] dark:bg-white/5 border border-black/15 dark:border-white/15 hover:border-black/30 dark:hover:border-white/30 text-[#14110f] dark:text-white font-semibold text-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C42] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-main)]"
                            >
                                View Projects
                            </Link>

                            <a
                                href={profile.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-[#14110f] dark:hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C42] rounded-lg"
                            >
                                Download CV
                                <ArrowDown size={14} />
                            </a>
                        </div>

                        {/* Single Grounded Metrics Proof Card */}
                        <div className="bg-black/[0.03] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 rounded-2xl px-4 sm:px-6 py-4 backdrop-blur-md grid grid-cols-3 divide-x divide-black/10 dark:divide-white/10 max-w-xl mx-auto lg:mx-0">
                            {stats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="px-2 sm:px-4 first:pl-0 last:pr-0 flex flex-col sm:flex-row items-center lg:items-start gap-1.5 sm:gap-2.5 text-center sm:text-left min-w-0"
                                >
                                    <stat.icon
                                        size={18}
                                        strokeWidth={1.8}
                                        className="text-[#FF7A45] shrink-0 sm:mt-1"
                                    />
                                    <div className="min-w-0">
                                        <div className="text-xl sm:text-2xl font-bold tabular-nums leading-none text-[#14110f] dark:text-white mb-1">
                                            {stat.value}
                                        </div>
                                        <div className="text-[10px] sm:text-xs text-zinc-600 dark:text-zinc-400 leading-tight">
                                            {stat.label}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* 2. Right Column — Faceless 3D Visual Stage */}
                    <motion.div
                        className="lg:col-span-6 xl:col-span-6 w-full flex flex-col items-center justify-center relative"
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="relative w-full max-w-[340px] sm:max-w-[430px] lg:max-w-[480px] xl:max-w-[520px] aspect-[4/4.3] flex items-end justify-center">
                            {/* Soft Ambient Radial Glow */}
                            <div
                                aria-hidden="true"
                                className="hero-ring-pulse absolute inset-[-4%] rounded-full pointer-events-none"
                                style={{
                                    background:
                                        'radial-gradient(circle, rgba(255,98,46,0.24) 0%, rgba(255,140,66,0.08) 40%, transparent 68%)',
                                }}
                            />

                            {/* Crisp Glowing Circular Halo Ring */}
                            <div
                                aria-hidden="true"
                                className="absolute top-[11%] left-1/2 -translate-x-1/2 w-[74%] aspect-square rounded-full border-[2px] border-[#FF7A45]/75 shadow-[0_0_45px_rgba(255,98,46,0.38)] pointer-events-none"
                            />

                            {/* Subtle Inner Secondary Glow Ring */}
                            <div
                                aria-hidden="true"
                                className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[66%] aspect-square rounded-full border border-[#FF8C42]/25 pointer-events-none"
                            />

                            {/* Tasteful Floating Amber Spark Dots */}
                            {SPARK_DOTS.map((dot, idx) => (
                                <span
                                    key={idx}
                                    aria-hidden="true"
                                    className={`absolute rounded-full bg-[#FF8C42] shadow-[0_0_10px_rgba(255,140,66,0.9)] pointer-events-none ${dot.size} ${dot.opacity}`}
                                    style={{
                                        top: dot.top,
                                        bottom: dot.bottom,
                                        left: dot.left,
                                        right: dot.right,
                                    }}
                                />
                            ))}

                            {/* Angled Translucent Amber Base Frame */}
                            <div
                                aria-hidden="true"
                                className="absolute bottom-[4%] left-1/2 -translate-x-1/2 w-[84%] h-[22%] rounded-[28px] border border-[#FF7A45]/35 bg-gradient-to-t from-[#FF5A36]/12 via-[#FF8C42]/5 to-transparent pointer-events-none"
                                style={{
                                    transform: 'translateX(-50%) perspective(700px) rotateX(62deg)',
                                    boxShadow: '0 14px 40px -10px rgba(255, 98, 46, 0.35)',
                                }}
                            />

                            {/* Faceless 3D Bust (gentle floating animation + bottom fade mask) */}
                            <div
                                className="hero-float-a relative z-10 w-[86%] h-[96%] flex items-end justify-center pointer-events-none select-none"
                                style={{
                                    maskImage:
                                        'linear-gradient(to bottom, black 78%, transparent 100%)',
                                    WebkitMaskImage:
                                        'linear-gradient(to bottom, black 78%, transparent 100%)',
                                }}
                            >
                                <img
                                    src="/images/hero-3d-bust.webp"
                                    alt="Stylized faceless 3D developer bust wearing a dark hoodie under a tailored blazer"
                                    draggable={false}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.55)]"
                                />
                            </div>

                            {/* Strictly 2 Minimal Floating Role Tags (Desktop & Tablet) */}
                            <div className="hidden sm:block hero-float-b absolute z-20 top-[24%] right-[-2%] lg:right-[-4%] bg-white/85 dark:bg-[#141416]/80 backdrop-blur-md border border-black/10 dark:border-white/15 rounded-xl px-4 py-2 text-xs font-medium text-[#14110f] dark:text-zinc-200 shadow-lg whitespace-nowrap pointer-events-none">
                                Full-Stack Developer
                            </div>

                            <div className="hidden sm:block hero-float-c absolute z-20 bottom-[22%] right-[-1%] lg:right-[-2%] bg-white/85 dark:bg-[#141416]/80 backdrop-blur-md border border-black/10 dark:border-white/15 rounded-xl px-4 py-2 text-xs font-medium text-[#14110f] dark:text-zinc-200 shadow-lg whitespace-nowrap pointer-events-none">
                                ICT Trainer &amp; Brand Designer
                            </div>
                        </div>

                        {/* Mobile Role Tags (cleanly stacked below figure, never clipped) */}
                        <div className="flex sm:hidden flex-wrap items-center justify-center gap-2 mt-3">
                            <span className="bg-white/85 dark:bg-[#141416]/80 backdrop-blur-md border border-black/10 dark:border-white/15 rounded-xl px-3.5 py-1.5 text-xs font-medium text-[#14110f] dark:text-zinc-200 shadow-md">
                                Full-Stack Developer
                            </span>
                            <span className="bg-white/85 dark:bg-[#141416]/80 backdrop-blur-md border border-black/10 dark:border-white/15 rounded-xl px-3.5 py-1.5 text-xs font-medium text-[#14110f] dark:text-zinc-200 shadow-md">
                                ICT Trainer &amp; Brand Designer
                            </span>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* 3. Subtle Bottom Edge Transition Cue */}
            <div className="container-custom relative z-10 w-full flex justify-center lg:justify-start pt-4 sm:pt-6">
                <a
                    href="#about"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-[#FF7A45] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C42] rounded-md"
                >
                    <ArrowDown size={13} />
                    <span>Scroll to explore</span>
                </a>
            </div>
        </section>
    );
};

export default Hero;
