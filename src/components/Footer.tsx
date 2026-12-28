import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Heart, Github, Twitter, Linkedin, Instagram, MessageCircle,
    Mail, Phone, MapPin, Send, Youtube, Facebook, Globe, Check, UserPlus
} from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { buildWhatsAppUrl, downloadVCard } from '../utils/contact';
import PWAInstallButton from './PWAInstallButton';

const Footer = () => {
    const [newsletterEmail, setNewsletterEmail] = useState('');
    const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'saved' | 'exists'>('idle');

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = newsletterEmail.trim().toLowerCase();
        if (!trimmed) return;

        try {
            const raw = localStorage.getItem('wk_newsletter_subscribers');
            const list: string[] = raw ? JSON.parse(raw) : [];
            if (list.includes(trimmed)) {
                setNewsletterStatus('exists');
            } else {
                list.push(trimmed);
                localStorage.setItem('wk_newsletter_subscribers', JSON.stringify(list));
                setNewsletterStatus('saved');
            }
            setNewsletterEmail('');
        } catch {
            setNewsletterStatus('saved');
            setNewsletterEmail('');
        }
    };

    const socials = [
        { icon: Github, label: 'GitHub', href: profile.socials.github, hoverBg: '#24292f' },
        { icon: Linkedin, label: 'LinkedIn', href: profile.socials.linkedin, hoverBg: '#0077b5' },
        { icon: Twitter, label: 'X / Twitter', href: profile.socials.twitter, hoverBg: '#1da1f2' },
        { icon: Instagram, label: 'Instagram', href: profile.socials.instagram, hoverBg: '#e1306c' },
        { icon: Youtube, label: 'YouTube', href: profile.socials.youtube, hoverBg: '#ff0000' },
        { icon: Facebook, label: 'Facebook', href: profile.socials.facebook, hoverBg: '#1877f2' },
        { icon: Globe, label: 'Website', href: profile.socials.website, hoverBg: '#e11d48' },
        { icon: MessageCircle, label: 'WhatsApp', href: buildWhatsAppUrl('Hi Wambia!'), hoverBg: '#16a34a' },
    ];

    return (
        <footer className="pt-12 md:pt-20 pb-8 md:pb-12 border-t" style={{ backgroundColor: 'var(--bg-main)', borderColor: 'var(--border-main)' }}>
            <div className="container-custom">
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 mb-12 md:mb-16">
                    {/* Brand Column */}
                    <div className="col-span-2 lg:col-span-2">
                        <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-primary-600 to-accent-500 rounded-xl md:rounded-2xl flex items-center justify-center text-white font-black text-xl md:text-2xl shadow-lg shadow-primary-600/20">
                                W
                            </div>
                            <span className="text-xl md:text-2xl font-black uppercase tracking-tight" style={{ color: 'var(--text-main)' }}>
                                Wambia.<span className="text-accent-500">K</span>
                            </span>
                        </div>
                        <p className="mb-6 max-w-sm leading-relaxed text-sm md:text-base" style={{ color: 'var(--text-muted)' }}>
                            Building dependable web applications, software systems, and brand identities from Kisumu, Kenya. Designing and mentoring since 2019; shipping web platforms since 2021.
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                            {socials.map((social) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    title={social.label}
                                    className="w-10 h-10 border rounded-xl flex items-center justify-center relative group overflow-hidden transition-colors hover:border-transparent"
                                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                                    whileHover={{ scale: 1.08 }}
                                    whileTap={{ scale: 0.94 }}
                                >
                                    <span
                                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                        style={{ backgroundColor: social.hoverBg }}
                                    />
                                    <social.icon
                                        size={18}
                                        className="relative z-10 text-[var(--text-muted)] group-hover:text-white transition-colors duration-200"
                                    />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="text-xs font-black uppercase tracking-widest mb-4 md:mb-6 border-l-2 border-primary-600 pl-3" style={{ color: 'var(--text-main)' }}>
                            Navigation
                        </h4>
                        <ul className="space-y-3">
                            {[
                                { name: 'Projects', href: '/projects' },
                                { name: 'Gallery', href: '/gallery' },
                                { name: 'Blog', href: '/blog' },
                                { name: 'Services', href: '/#services' },
                                { name: 'About', href: '/#about' },
                                { name: 'Contact', href: '/#contact' },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.href}
                                        className="text-sm font-medium transition-colors hover:text-primary-500"
                                        style={{ color: 'var(--text-muted)' }}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Specialties */}
                    <div>
                        <h4 className="text-xs font-black uppercase tracking-widest mb-4 md:mb-6 border-l-2 border-primary-600 pl-3" style={{ color: 'var(--text-main)' }}>
                            Specialties
                        </h4>
                        <ul className="space-y-3">
                            {['Web Applications', 'React & Next.js', 'Laravel & APIs', 'M-Pesa Integration', 'Brand Identity'].map((item) => (
                                <li key={item} className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Direct Contact */}
                    <div className="col-span-2 lg:col-span-1">
                        <h4 className="text-xs font-black uppercase tracking-widest mb-4 md:mb-6 border-l-2 border-primary-600 pl-3" style={{ color: 'var(--text-main)' }}>
                            Contact
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-primary-500 shrink-0 mt-0.5" />
                                <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{profile.location}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-primary-500 shrink-0" />
                                <a href={`mailto:${profile.email}`} className="text-sm hover:text-primary-500 transition-colors truncate" style={{ color: 'var(--text-muted)' }}>
                                    {profile.email}
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-primary-500 shrink-0" />
                                <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="text-sm hover:text-primary-500 transition-colors" style={{ color: 'var(--text-muted)' }}>
                                    {profile.phone}
                                </a>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={downloadVCard}
                                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary-500 hover:text-primary-400 transition-colors pt-1"
                                >
                                    <UserPlus size={14} /> Save Contact (.vcf)
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Newsletter */}
                <div className="border-t pt-8 md:pt-12 grid md:grid-cols-2 gap-6 items-center" style={{ borderColor: 'var(--border-main)' }}>
                    <div>
                        <h4 className="text-lg md:text-2xl font-black mb-1" style={{ color: 'var(--text-main)' }}>Stay Updated</h4>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                            Get occasional updates on new projects, tutorials, and design work.
                        </p>
                    </div>
                    <div>
                        <form
                            onSubmit={handleSubscribe}
                            className="flex gap-2 p-1.5 rounded-2xl border"
                            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                        >
                            <input
                                type="email"
                                required
                                value={newsletterEmail}
                                onChange={(e) => {
                                    setNewsletterEmail(e.target.value);
                                    if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
                                }}
                                aria-label="Email address for updates"
                                placeholder="you@example.com"
                                className="flex-1 bg-transparent px-4 py-2.5 rounded-xl focus:outline-none text-sm placeholder:text-zinc-500"
                                style={{ color: 'var(--text-main)' }}
                            />
                            <button
                                type="submit"
                                aria-label="Subscribe to updates"
                                className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                            >
                                Subscribe <Send size={14} />
                            </button>
                        </form>
                        {newsletterStatus === 'saved' && (
                            <p className="mt-2 text-xs font-medium text-emerald-500 flex items-center gap-1.5">
                                <Check size={14} /> Thanks! Your email has been saved for future updates.
                            </p>
                        )}
                        {newsletterStatus === 'exists' && (
                            <p className="mt-2 text-xs font-medium text-primary-500">
                                You are already subscribed with this browser.
                            </p>
                        )}
                    </div>
                </div>

                {/* Copyright */}
                <div
                    className="border-t mt-8 md:mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs"
                    style={{ borderColor: 'var(--border-main)', color: 'var(--text-muted)' }}
                >
                    <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        <PWAInstallButton label="Install Portfolio" />
                        <div className="flex items-center gap-1.5">
                            Built with <Heart size={13} className="text-primary-600 fill-primary-600" /> in Kisumu, Kenya
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
