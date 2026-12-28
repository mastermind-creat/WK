import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2, UserPlus } from 'lucide-react';
import { profile } from '../data/portfolio';
import { buildMailtoUrl, buildWhatsAppUrl, downloadVCard } from '../utils/contact';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [savedNotice, setSavedNotice] = useState(false);

    useEffect(() => {
        const handlePrefill = (event: Event) => {
            const detail = (event as CustomEvent<{ subject?: string; message?: string }>).detail;
            if (!detail) return;
            setFormData((prev) => ({
                ...prev,
                subject: detail.subject || prev.subject,
                message: detail.message || prev.message,
            }));
        };

        window.addEventListener('prefillContact', handlePrefill);
        return () => window.removeEventListener('prefillContact', handlePrefill);
    }, []);

    const formattedMessage = `New Portfolio Inquiry\n\nName: ${formData.name || 'Visitor'}\nEmail: ${formData.email || 'Not provided'}\nSubject: ${formData.subject || 'Project Inquiry'}\n\n${formData.message}`;

    const handleSaveDraft = (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const existing = JSON.parse(localStorage.getItem('wk_contact_inquiries') || '[]');
            existing.push({ ...formData, createdAt: new Date().toISOString() });
            localStorage.setItem('wk_contact_inquiries', JSON.stringify(existing));
        } catch {
            // ignore storage errors
        }
        setSavedNotice(true);
    };

    return (
        <section id="contact" className="section-padding relative overflow-hidden" style={{ backgroundColor: 'var(--bg-main)' }}>
            <div className="container-custom relative z-10">
                <motion.div
                    className="text-center mb-10 md:mb-14"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-5xl font-black mb-3 gradient-text">Get In Touch</h2>
                    <p className="max-w-xl mx-auto text-sm md:text-base" style={{ color: 'var(--text-muted)' }}>
                        Have a website, web app, or branding project in mind? Reach out via WhatsApp or email.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    {/* Info Column */}
                    <div className="lg:col-span-5 space-y-5">
                        <div
                            className="p-6 md:p-8 rounded-3xl shadow-lg border"
                            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                        >
                            <h3 className="text-xl font-black mb-6 border-l-4 border-primary-600 pl-4" style={{ color: 'var(--text-main)' }}>
                                Direct Contact
                            </h3>

                            <div className="space-y-5">
                                <a href={`mailto:${profile.email}`} className="flex items-center gap-4 group">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center border text-primary-500 group-hover:bg-primary-600 group-hover:text-white transition-colors"
                                        style={{ backgroundColor: 'var(--bg-main)', borderColor: 'var(--border-main)' }}
                                    >
                                        <Mail size={20} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Email</p>
                                        <p className="text-sm md:text-base font-bold truncate group-hover:text-primary-500 transition-colors" style={{ color: 'var(--text-main)' }}>
                                            {profile.email}
                                        </p>
                                    </div>
                                </a>

                                <a href={buildWhatsAppUrl("Hi Wambia! I'd like to discuss a project.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center border text-primary-500 group-hover:bg-primary-600 group-hover:text-white transition-colors"
                                        style={{ backgroundColor: 'var(--bg-main)', borderColor: 'var(--border-main)' }}
                                    >
                                        <Phone size={20} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Call / WhatsApp</p>
                                        <p className="text-sm md:text-base font-bold truncate group-hover:text-primary-500 transition-colors" style={{ color: 'var(--text-main)' }}>
                                            {profile.phone}
                                        </p>
                                    </div>
                                </a>

                                <div className="flex items-center gap-4">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center border text-primary-500"
                                        style={{ backgroundColor: 'var(--bg-main)', borderColor: 'var(--border-main)' }}
                                    >
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Location</p>
                                        <p className="text-sm md:text-base font-bold" style={{ color: 'var(--text-main)' }}>
                                            {profile.location}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={downloadVCard}
                                className="mt-6 w-full py-3 rounded-xl border text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 hover:border-primary-500 hover:text-primary-500 transition-colors"
                                style={{ borderColor: 'var(--border-main)', color: 'var(--text-main)', backgroundColor: 'var(--bg-main)' }}
                            >
                                <UserPlus size={15} /> Save Contact Card (.vcf)
                            </button>
                        </div>

                        <div className="bg-primary-600 p-6 md:p-8 rounded-3xl shadow-xl text-white">
                            <MessageSquare className="mb-4 opacity-80" size={32} />
                            <h3 className="text-xl font-black mb-2">Typical Response Time</h3>
                            <p className="text-sm opacity-90 leading-relaxed mb-4">
                                I usually reply to new project inquiries within 24 hours on WhatsApp and email.
                            </p>
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-black/20 rounded-full text-[11px] font-bold uppercase tracking-wider">
                                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                                Currently Accepting Projects
                            </div>
                        </div>
                    </div>

                    {/* Form Column */}
                    <div
                        className="lg:col-span-7 p-6 md:p-10 rounded-3xl shadow-lg border"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                    >
                        <form className="space-y-5" onSubmit={handleSaveDraft}>
                            <div className="grid sm:grid-cols-2 gap-5">
                                <div className="space-y-2">
                                    <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                                        Your Name
                                    </label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        required
                                        placeholder="Jane Doe"
                                        value={formData.name}
                                        onChange={(e) => {
                                            setFormData({ ...formData, name: e.target.value });
                                            setSavedNotice(false);
                                        }}
                                        className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 text-sm"
                                        style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-main)', borderColor: 'var(--border-main)' }}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="contact-email" className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                                        Email Address
                                    </label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        required
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={(e) => {
                                            setFormData({ ...formData, email: e.target.value });
                                            setSavedNotice(false);
                                        }}
                                        className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 text-sm"
                                        style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-main)', borderColor: 'var(--border-main)' }}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="contact-subject" className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                                    Subject
                                </label>
                                <input
                                    id="contact-subject"
                                    type="text"
                                    required
                                    placeholder="e.g. Business website or M-Pesa integration"
                                    value={formData.subject}
                                    onChange={(e) => {
                                        setFormData({ ...formData, subject: e.target.value });
                                        setSavedNotice(false);
                                    }}
                                    className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 text-sm"
                                    style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-main)', borderColor: 'var(--border-main)' }}
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="contact-message" className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                                    Project Details
                                </label>
                                <textarea
                                    id="contact-message"
                                    rows={5}
                                    required
                                    placeholder="Share your goals, key features, and target timeline..."
                                    value={formData.message}
                                    onChange={(e) => {
                                        setFormData({ ...formData, message: e.target.value });
                                        setSavedNotice(false);
                                    }}
                                    className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 resize-none text-sm"
                                    style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-main)', borderColor: 'var(--border-main)' }}
                                />
                            </div>

                            <div className="grid sm:grid-cols-2 gap-3 pt-1">
                                <a
                                    href={buildWhatsAppUrl(formattedMessage)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="py-3.5 bg-primary-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 hover:bg-primary-700 transition-colors"
                                >
                                    Send via WhatsApp <Send size={15} />
                                </a>
                                <a
                                    href={buildMailtoUrl(formData.subject || 'New Project Inquiry', formattedMessage)}
                                    className="py-3.5 border font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 hover:border-primary-500 hover:text-primary-500 transition-colors"
                                    style={{ borderColor: 'var(--border-main)', color: 'var(--text-main)', backgroundColor: 'var(--bg-main)' }}
                                >
                                    Send via Email <Mail size={15} />
                                </a>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-2.5 text-xs font-bold uppercase tracking-wider hover:text-primary-500 transition-colors"
                                style={{ color: 'var(--text-muted)' }}
                            >
                                Save draft for later
                            </button>

                            {savedNotice && (
                                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-medium flex items-center gap-2">
                                    <CheckCircle2 size={16} className="shrink-0" />
                                    Draft saved in this browser. Click WhatsApp or Email above to send directly.
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
