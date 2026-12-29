import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDown, Rocket, Palette, Award } from 'lucide-react';
import { profile } from '../data/portfolio';
import { useRef } from 'react';
import MatrixHaloCanvas from './MatrixHaloCanvas';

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
            className="relative h-auto min-h-fit flex flex-col justify-start items-stretch overflow-x-clip pt-[76px] sm:pt-[82px] md:pt-[94px] lg:pt-[98px] pb-10 sm:pb-14 lg:pb-16 bg-[var(--bg-main)] dark:bg-[#0a0908]"
        >
            {/* Subtle Ambient Background Layers (bottom seamless dissolve + subtle left tint) */}
            <motion.div
                aria-hidden="true"
                className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
                style={{ y: bgY }}
            >
                <div
                    className="absolute top-[12%] left-[-12%] w-[280px] sm:w-[420px] h-[280px] sm:h-[420px] rounded-full opacity-20 dark:opacity-35"
                    style={{
                        background:
                            'radial-gradient(circle, rgba(255,90,54,0.14) 0%, transparent 70%)',
                    }}
                />
                {/* Seamless bottom dissolve into About Me (zero hard edge) */}
                <div
                    className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
                    style={{
                        background:
                            'linear-gradient(to bottom, transparent 0%, var(--bg-main) 100%)',
                    }}
                />
            </motion.div>

            {/* Subtle Availability Indicator Centered Directly Below Navbar */}
            <div className="container-custom relative z-10 w-full flex justify-center mb-3 sm:mb-4">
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
            <div className="container-custom relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-start lg:items-center w-full">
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
                        <div className="relative w-full max-w-[320px] sm:max-w-[370px] lg:max-w-[390px] xl:max-w-[420px] flex flex-col items-center justify-end">
                            {/* Wide Ambient Radial Glow Anchored Behind the Portrait & Halo */}
                            <div
                                aria-hidden="true"
                                className="hero-ring-pulse absolute -top-[8%] left-1/2 -translate-x-1/2 w-[135%] aspect-square rounded-full pointer-events-none opacity-65 dark:opacity-100"
                                style={{
                                    background:
                                        'radial-gradient(circle, rgba(255,98,46,0.26) 0%, rgba(255,140,66,0.09) 40%, transparent 68%)',
                                }}
                            />

                            {/* Crisp Glowing Circular Halo Ring Behind the Head with On-Brand Matrix Rain */}
                            <div
                                aria-hidden="true"
                                className="absolute top-[2%] left-1/2 -translate-x-1/2 w-[82%] aspect-square rounded-full overflow-hidden border-[2px] border-[#FF7A45]/75 shadow-[0_0_45px_rgba(255,98,46,0.36)] pointer-events-none"
                            >
                                <MatrixHaloCanvas />
                            </div>

                            {/* Subtle Inner Secondary Glow Ring */}
                            <div
                                aria-hidden="true"
                                className="absolute top-[6%] left-1/2 -translate-x-1/2 w-[72%] aspect-square rounded-full border border-[#FF8C42]/25 pointer-events-none"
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

                            {/* Pop-Out Studio Portrait Stage (exact 780:1125 aspect ratio for zero edge gaps) */}
                            <div className="hero-float-a relative z-10 w-[86%] aspect-[780/1125] select-none pointer-events-none">
                                {/* Sleek Rounded Obsidian Frame Behind Lower Body (head pops cleanly out top!) */}
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-x-0 bottom-0 top-[38.5%] rounded-[28px] sm:rounded-[32px] border border-[#FF7A45]/30 dark:border-white/12 shadow-[0_26px_60px_-18px_rgba(20,17,15,0.42)] dark:shadow-[0_26px_68px_-14px_rgba(0,0,0,0.85)] overflow-hidden"
                                    style={{
                                        background:
                                            'radial-gradient(circle at 22% 18%, rgba(255,112,56,0.22) 0%, transparent 48%), radial-gradient(circle at 82% 24%, rgba(34,211,238,0.18) 0%, transparent 46%), linear-gradient(180deg, #17110f 0%, #0d0908 42%, #050404 100%)',
                                    }}
                                />

                                {/* Portrait Image (bottom corners cleanly clipped to match frame, no rectangular drop-shadow!) */}
                                <img
                                    src="/images/hero-portrait-card-v2.webp"
                                    alt="Wambia Kennedy holding a glowing profile card for @mastermind_creat"
                                    draggable={false}
                                    referrerPolicy="no-referrer"
                                    className="relative z-10 w-full h-full object-contain object-bottom rounded-b-[28px] sm:rounded-b-[32px]"
                                />

                                {/* Subtle Glass Rim Highlight Locking All Edges Together */}
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-x-0 bottom-0 top-[38.5%] z-20 rounded-[28px] sm:rounded-[32px] border border-white/10 pointer-events-none"
                                    style={{
                                        boxShadow:
                                            'inset 0 1px 0 rgba(255,255,255,0.16), inset 0 -1px 0 rgba(255,122,69,0.22)',
                                    }}
                                />
                            </div>

                            {/* Strictly 2 Minimal Floating Role Tags (Positioned Completely Clear of Card & Face) */}
                            <div className="hidden sm:block hero-float-b absolute z-30 top-[15%] right-[-10%] lg:right-[-16%] bg-white/90 dark:bg-[#141416]/85 backdrop-blur-md border border-black/10 dark:border-white/15 rounded-xl px-4 py-2 text-xs font-medium text-[#14110f] dark:text-zinc-200 shadow-lg whitespace-nowrap pointer-events-none">
                                Full-Stack Developer
                            </div>

                            <div className="hidden sm:block hero-float-c absolute z-30 bottom-[7%] right-[-10%] lg:right-[-16%] bg-white/90 dark:bg-[#141416]/85 backdrop-blur-md border border-black/10 dark:border-white/15 rounded-xl px-4 py-2 text-xs font-medium text-[#14110f] dark:text-zinc-200 shadow-lg whitespace-nowrap pointer-events-none">
                                ICT Trainer &amp; Brand Designer
                            </div>
                        </div>

                        {/* Mobile Role Tags (cleanly stacked below card, never clipped) */}
                        <div className="flex sm:hidden flex-wrap items-center justify-center gap-2 mt-4">
                            <span className="bg-white/90 dark:bg-[#141416]/85 backdrop-blur-md border border-black/10 dark:border-white/15 rounded-xl px-3.5 py-1.5 text-xs font-medium text-[#14110f] dark:text-zinc-200 shadow-md">
                                Full-Stack Developer
                            </span>
                            <span className="bg-white/90 dark:bg-[#141416]/85 backdrop-blur-md border border-black/10 dark:border-white/15 rounded-xl px-3.5 py-1.5 text-xs font-medium text-[#14110f] dark:text-zinc-200 shadow-md">
                                ICT Trainer &amp; Brand Designer
                            </span>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* 3. Subtle Bottom Edge Transition Cue */}
            <div className="container-custom relative z-10 w-full flex justify-center lg:justify-start pt-5 sm:pt-6">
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
