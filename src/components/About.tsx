import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    User, Globe, Briefcase, Trophy, Users, Download, Award,
    Quote, Lightbulb, GraduationCap, Printer, X, Mail, Phone, MapPin, UserPlus,
    Github, Linkedin, Twitter, Instagram, Youtube, Facebook
} from 'lucide-react';
import { profile, skills } from '../data/portfolio';
import { downloadVCard } from '../utils/contact';
import IDBadge from './IDBadge';

const About = () => {
    const [showCvModal, setShowCvModal] = useState(false);

    useEffect(() => {
        if (!showCvModal) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setShowCvModal(false);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [showCvModal]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 18 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <section id="about" className="section-padding pt-6 sm:pt-10 md:pt-32 lg:pt-40 relative overflow-hidden" style={{ backgroundColor: 'var(--bg-main)' }}>
            {/* Clean CSS-only subtle background */}
            <div
                className="no-print absolute inset-0 z-0 pointer-events-none opacity-40"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 20% 20%, rgba(225, 29, 72, 0.06), transparent 45%), radial-gradient(circle at 80% 80%, rgba(225, 29, 72, 0.05), transparent 45%)',
                }}
            />

            <div className="container-custom relative z-10">
                {/* Header */}
                <motion.div
                    className="flex flex-col items-center mb-10 md:mb-16 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border mb-4"
                        style={{ borderColor: 'var(--border-main)' }}
                    >
                        <User className="w-3.5 h-3.5 text-primary-500" />
                        <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                            Profile & Background
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black gradient-text tracking-tight">About Me</h2>
                </motion.div>

                {/* Interactive 3D Developer ID Badge */}
                <div className="flex justify-center mb-10 md:mb-14">
                    <IDBadge />
                </div>

                {/* Bento Grid Layout */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5 md:gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {/* Identity Card */}
                    <motion.div
                        variants={itemVariants}
                        className="md:col-span-6 lg:col-span-8 glass rounded-3xl p-6 md:p-8 border hover:border-primary-500/30 transition-colors relative overflow-hidden group"
                        style={{ borderColor: 'var(--border-main)' }}
                    >
                        <div className="relative z-10 flex flex-col sm:flex-row gap-5 sm:gap-6 items-start">
                            {/* Vertical Social Media Links Rail */}
                            <nav
                                aria-label="Social media profiles"
                                className="flex flex-row flex-wrap sm:flex-col items-center gap-2.5 shrink-0 sm:pr-6 sm:border-r w-full sm:w-auto pb-4 sm:pb-0 border-b sm:border-b-0"
                                style={{ borderColor: 'var(--border-main)' }}
                            >
                                {[
                                    { label: 'GitHub', href: profile.socials.github, icon: Github },
                                    { label: 'LinkedIn', href: profile.socials.linkedin, icon: Linkedin },
                                    { label: 'X / Twitter', href: profile.socials.twitter, icon: Twitter },
                                    { label: 'Instagram', href: profile.socials.instagram, icon: Instagram },
                                    { label: 'YouTube', href: profile.socials.youtube, icon: Youtube },
                                    { label: 'Facebook', href: profile.socials.facebook, icon: Facebook },
                                ].map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}
                                        title={social.label}
                                        className="group/social relative w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 sm:hover:translate-y-0 sm:hover:translate-x-1 hover:border-transparent hover:bg-gradient-to-br hover:from-[#FF5A36] hover:to-[#FF8C42] hover:text-white hover:shadow-[0_0_18px_rgba(255,90,54,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C42]"
                                        style={{
                                            borderColor: 'var(--border-main)',
                                            backgroundColor: 'var(--bg-surface)',
                                            color: 'var(--text-muted)',
                                        }}
                                    >
                                        <social.icon
                                            size={17}
                                            className="transition-transform duration-300 group-hover/social:scale-110"
                                        />
                                    </a>
                                ))}
                            </nav>

                            <div className="space-y-4 flex-1 min-w-0">
                                <div>
                                    <h3
                                        data-text={profile.name}
                                        className="glitch-name text-2xl sm:text-3xl md:text-4xl font-black tracking-tight cursor-default"
                                        style={{ color: 'var(--text-main)' }}
                                    >
                                        {profile.name}
                                    </h3>
                                </div>
                                <p
                                    className="leading-relaxed text-sm md:text-base text-justify"
                                    style={{ color: 'var(--text-muted)' }}
                                >
                                    {profile.about}
                                </p>
                                <div className="flex flex-wrap items-center gap-3 pt-1">
                                    <a
                                        href={profile.resumeUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-primary-700 transition-colors"
                                    >
                                        <Download size={14} /> Download CV
                                    </a>
                                    <button
                                        type="button"
                                        onClick={() => setShowCvModal(true)}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold uppercase tracking-wider hover:border-primary-500 transition-colors"
                                        style={{ borderColor: 'var(--border-main)', color: 'var(--text-main)', backgroundColor: 'var(--bg-surface)' }}
                                    >
                                        <Printer size={14} /> Printable CV
                                    </button>
                                    <button
                                        type="button"
                                        onClick={downloadVCard}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold uppercase tracking-wider hover:border-primary-500 transition-colors"
                                        style={{ borderColor: 'var(--border-main)', color: 'var(--text-muted)', backgroundColor: 'var(--bg-surface)' }}
                                    >
                                        <UserPlus size={14} /> Save Contact
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Quick Facts */}
                    <motion.div
                        variants={itemVariants}
                        className="md:col-span-6 lg:col-span-4 glass rounded-3xl p-6 md:p-8 border flex flex-col justify-center"
                        style={{ borderColor: 'var(--border-main)' }}
                    >
                        <h4 className="font-black uppercase tracking-widest text-xs mb-5" style={{ color: 'var(--text-muted)' }}>
                            Quick Details
                        </h4>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <Globe className="text-primary-500 shrink-0 mt-0.5" size={18} />
                                <div>
                                    <div className="text-[11px] uppercase font-bold" style={{ color: 'var(--text-muted)' }}>Location</div>
                                    <div className="text-sm md:text-base font-semibold" style={{ color: 'var(--text-main)' }}>{profile.location}</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Users className="text-primary-500 shrink-0 mt-0.5" size={18} />
                                <div>
                                    <div className="text-[11px] uppercase font-bold" style={{ color: 'var(--text-muted)' }}>Languages</div>
                                    <div className="text-sm md:text-base font-semibold" style={{ color: 'var(--text-main)' }}>{profile.languages.join(" / ")}</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Briefcase className="text-primary-500 shrink-0 mt-0.5" size={18} />
                                <div>
                                    <div className="text-[11px] uppercase font-bold" style={{ color: 'var(--text-muted)' }}>Availability</div>
                                    <div className="text-sm md:text-base text-emerald-500 font-semibold flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                        Open for Work
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Experience Timeline */}
                    <motion.div
                        variants={itemVariants}
                        className="md:col-span-6 lg:col-span-4 lg:row-span-2 glass rounded-3xl p-6 md:p-8 border flex flex-col"
                        style={{ borderColor: 'var(--border-main)' }}
                    >
                        <div className="flex items-center gap-2.5 mb-6">
                            <Briefcase className="text-primary-500" size={18} />
                            <h3 className="text-lg font-black" style={{ color: 'var(--text-main)' }}>Experience</h3>
                        </div>

                        <div className="relative space-y-6 pl-6 border-l ml-1.5" style={{ borderColor: 'var(--border-main)' }}>
                            {profile.experience.map((job) => (
                                <div key={`${job.title}-${job.company}`} className="relative group">
                                    <div
                                        className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-primary-500 transition-transform group-hover:scale-125"
                                        style={{ backgroundColor: 'var(--bg-main)' }}
                                    />
                                    <h4 className="font-bold text-sm leading-tight group-hover:text-primary-500 transition-colors" style={{ color: 'var(--text-main)' }}>
                                        {job.title}
                                    </h4>
                                    <div className="text-[11px] font-mono mt-0.5" style={{ color: 'var(--text-muted)' }}>
                                        {job.period}
                                    </div>
                                    <div className="text-xs font-semibold text-primary-500/90 mb-1">
                                        {job.company}
                                    </div>
                                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                                        {job.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Education */}
                    <motion.div
                        variants={itemVariants}
                        className="md:col-span-3 lg:col-span-4 glass rounded-3xl p-6 md:p-8 border"
                        style={{ borderColor: 'var(--border-main)' }}
                    >
                        <div className="flex items-center gap-2.5 mb-5">
                            <GraduationCap className="text-primary-500" size={18} />
                            <h3 className="text-lg font-black" style={{ color: 'var(--text-main)' }}>Education & Training</h3>
                        </div>
                        <div className="space-y-3">
                            {profile.education.map((edu) => (
                                <div
                                    key={edu.degree}
                                    className="rounded-2xl p-3.5 border hover:border-primary-500/30 transition-colors"
                                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                                >
                                    <div className="font-bold text-xs md:text-sm mb-1" style={{ color: 'var(--text-main)' }}>
                                        {edu.degree}
                                    </div>
                                    <div className="flex flex-wrap justify-between items-center gap-2">
                                        <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                                            {edu.institution}
                                        </div>
                                        <div className="text-[10px] bg-primary-500/10 text-primary-500 px-2 py-0.5 rounded-md font-bold shrink-0 whitespace-nowrap">
                                            {edu.period}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Awards & Leadership */}
                    <motion.div
                        variants={itemVariants}
                        className="md:col-span-3 lg:col-span-4 glass rounded-3xl p-6 md:p-8 border"
                        style={{ borderColor: 'var(--border-main)' }}
                    >
                        <div className="flex items-center gap-2.5 mb-5">
                            <Trophy className="text-primary-500" size={18} />
                            <h3 className="text-lg font-black" style={{ color: 'var(--text-main)' }}>Awards & Leadership</h3>
                        </div>
                        <div className="space-y-3">
                            {profile.awards.map((award) => (
                                <div key={`${award.title}-${award.year}`} className="flex gap-3 items-start">
                                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                                        <Award size={15} />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="font-bold text-xs leading-snug" style={{ color: 'var(--text-main)' }}>
                                            {award.title}
                                        </div>
                                        <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                                            {award.subtitle} · {award.year}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {profile.leadership.map((lead) => (
                                <div
                                    key={lead.title}
                                    className="flex gap-3 items-start pt-2.5 border-t"
                                    style={{ borderColor: 'var(--border-main)' }}
                                >
                                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
                                        <Users size={15} />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="font-bold text-xs leading-snug" style={{ color: 'var(--text-main)' }}>
                                            {lead.title}
                                        </div>
                                        <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                                            {lead.period}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Fun Fact */}
                    <motion.div
                        variants={itemVariants}
                        className="md:col-span-6 lg:col-span-8 glass rounded-3xl p-6 md:p-8 border border-accent-500/30 bg-accent-500/5 relative overflow-hidden flex flex-col justify-center"
                    >
                        <Lightbulb className="absolute top-4 right-4 text-accent-500/15 w-16 h-16 rotate-12" />
                        <h4 className="text-accent-600 dark:text-accent-400 font-black uppercase tracking-widest text-xs mb-3">A Light Note</h4>
                        <p className="font-medium text-sm md:text-base italic leading-relaxed relative z-10" style={{ color: 'var(--text-main)' }}>
                            "{profile.funFact}"
                        </p>
                    </motion.div>

                    {/* Endorsements & Client Feedback */}
                    <motion.div
                        variants={itemVariants}
                        className="md:col-span-6 lg:col-span-12 glass rounded-3xl p-6 md:p-8 border flex flex-col justify-center"
                        style={{ borderColor: 'var(--border-main)' }}
                    >
                        <div className="flex items-center gap-2.5 mb-5">
                            <Quote className="text-accent-500" size={18} />
                            <h3 className="text-lg font-black" style={{ color: 'var(--text-main)' }}>Endorsements & Client Feedback</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {profile.testimonials.map((testi) => {
                                const initials = testi.name
                                    .split(' ')
                                    .filter((part) => !part.includes('.'))
                                    .slice(0, 2)
                                    .map((part) => part[0])
                                    .join('')
                                    .toUpperCase();
                                return (
                                    <div
                                        key={testi.name}
                                        className="rounded-2xl p-5 border flex flex-col justify-between hover:border-accent-500/40 transition-colors"
                                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                                    >
                                        <p className="text-sm italic leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                                            "{testi.content}"
                                        </p>
                                        <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: 'var(--border-main)' }}>
                                            {testi.image ? (
                                                <img
                                                    src={testi.image}
                                                    alt={testi.name}
                                                    loading="lazy"
                                                    className="w-10 h-10 rounded-full object-cover border shrink-0"
                                                    style={{ borderColor: 'var(--accent-main)' }}
                                                />
                                            ) : (
                                                <div
                                                    aria-hidden="true"
                                                    className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-600 to-accent-500 text-white text-xs font-black flex items-center justify-center shrink-0"
                                                >
                                                    {initials}
                                                </div>
                                            )}
                                            <div className="min-w-0">
                                                <div className="font-bold text-sm truncate" style={{ color: 'var(--text-main)' }}>{testi.name}</div>
                                                <div className="text-xs text-accent-600 dark:text-accent-400 font-medium leading-tight">{testi.role}</div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Printable CV Modal */}
            <AnimatePresence>
                {showCvModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="print-cv-overlay fixed inset-0 z-[120] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
                        onClick={() => setShowCvModal(false)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="print-cv-sheet w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border shadow-2xl p-6 md:p-10 custom-scrollbar"
                            style={{ backgroundColor: 'var(--bg-main)', borderColor: 'var(--border-main)', color: 'var(--text-main)' }}
                        >
                            {/* Top Actions (Hidden when printing) */}
                            <div className="no-print flex items-center justify-between gap-3 pb-6 mb-6 border-b" style={{ borderColor: 'var(--border-main)' }}>
                                <span className="text-xs font-bold uppercase tracking-widest text-primary-500">Print-Friendly Resume</span>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => window.print()}
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-primary-700"
                                    >
                                        <Printer size={14} /> Print / Save PDF
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setShowCvModal(false)}
                                        aria-label="Close resume preview"
                                        className="w-9 h-9 rounded-full border flex items-center justify-center hover:border-primary-500"
                                        style={{ borderColor: 'var(--border-main)' }}
                                    >
                                        <X size={18} />
                                    </button>
                                </div>
                            </div>

                            {/* Resume Content */}
                            <div className="space-y-6">
                                <header className="border-b pb-5" style={{ borderColor: 'var(--border-main)' }}>
                                    <h2 className="text-3xl font-black tracking-tight">{profile.name}</h2>
                                    <p className="text-primary-500 font-bold text-sm mt-1">{profile.role}</p>
                                    <div className="flex flex-wrap gap-4 mt-3 text-xs" style={{ color: 'var(--text-muted)' }}>
                                        <span className="inline-flex items-center gap-1.5"><MapPin size={13} /> {profile.location}</span>
                                        <span className="inline-flex items-center gap-1.5"><Mail size={13} /> {profile.email}</span>
                                        <span className="inline-flex items-center gap-1.5"><Phone size={13} /> {profile.phone}</span>
                                    </div>
                                </header>

                                <section>
                                    <h3 className="text-xs font-black uppercase tracking-widest text-primary-500 mb-2">Summary</h3>
                                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{profile.about}</p>
                                </section>

                                <section>
                                    <h3 className="text-xs font-black uppercase tracking-widest text-primary-500 mb-2">Core Skills</h3>
                                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                                        {profile.coreSkills.join(' • ')}
                                    </p>
                                </section>

                                <section>
                                    <h3 className="text-xs font-black uppercase tracking-widest text-primary-500 mb-2">Hard Skills</h3>
                                    <div className="space-y-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                                        {profile.hardSkills.map((group) => (
                                            <div key={group.label}>
                                                <strong style={{ color: 'var(--text-main)' }}>{group.label}:</strong> {group.value}
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <section>
                                    <h3 className="text-xs font-black uppercase tracking-widest text-primary-500 mb-3">Work Experience</h3>
                                    <div className="space-y-3">
                                        {profile.experience.map((job) => (
                                            <div key={`${job.title}-${job.company}`}>
                                                <div className="flex flex-wrap justify-between gap-2">
                                                    <span className="font-bold text-sm">{job.title} — {job.company}</span>
                                                    <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{job.period}</span>
                                                </div>
                                                <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-muted)' }}>{job.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <section>
                                    <h3 className="text-xs font-black uppercase tracking-widest text-primary-500 mb-2">Technical Skills Summary</h3>
                                    <div className="grid sm:grid-cols-2 gap-3 text-xs">
                                        {skills.map((group) => (
                                            <div key={group.category}>
                                                <div className="font-bold mb-0.5">{group.category}</div>
                                                <div style={{ color: 'var(--text-muted)' }}>{group.items.map((i) => i.name).join(', ')}</div>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <section>
                                    <h3 className="text-xs font-black uppercase tracking-widest text-primary-500 mb-2">Education & Certifications</h3>
                                    <div className="space-y-1.5 text-xs">
                                        {profile.education.map((edu) => (
                                            <div key={edu.degree} className="flex justify-between gap-2">
                                                <span><strong>{edu.degree}</strong> — {edu.institution}</span>
                                                <span className="shrink-0" style={{ color: 'var(--text-muted)' }}>{edu.period}</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <section>
                                    <h3 className="text-xs font-black uppercase tracking-widest text-primary-500 mb-2">Awards</h3>
                                    <ul className="space-y-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                                        {profile.awards.map((award) => (
                                            <li key={`${award.title}-${award.year}`}>
                                                <strong style={{ color: 'var(--text-main)' }}>{award.title}</strong> — {award.subtitle} ({award.year})
                                            </li>
                                        ))}
                                    </ul>
                                </section>

                                <section>
                                    <h3 className="text-xs font-black uppercase tracking-widest text-primary-500 mb-2">Languages & Interests</h3>
                                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                                        <strong style={{ color: 'var(--text-main)' }}>Languages:</strong> {profile.languages.join(', ')}
                                        {' · '}
                                        <strong style={{ color: 'var(--text-main)' }}>Interests:</strong> {profile.interests.join(', ')}
                                    </p>
                                </section>

                                <section>
                                    <h3 className="text-xs font-black uppercase tracking-widest text-primary-500 mb-3">References</h3>
                                    <div className="grid sm:grid-cols-3 gap-4 text-xs">
                                        {profile.references.map((ref) => (
                                            <div key={ref.email} className="space-y-0.5">
                                                <div className="font-bold" style={{ color: 'var(--text-main)' }}>{ref.name}</div>
                                                <div style={{ color: 'var(--text-muted)' }}>{ref.title}</div>
                                                <div style={{ color: 'var(--text-muted)' }}>{ref.organization}</div>
                                                <div className="text-primary-500 break-all">{ref.email}</div>
                                                <div style={{ color: 'var(--text-muted)' }}>{ref.phone}</div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default About;
