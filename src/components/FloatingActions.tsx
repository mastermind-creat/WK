import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Settings, MessageCircle, Briefcase, Mail, MessageSquare, X, Sun, Moon, Laptop } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCurrency } from '../context/CurrencyContext';
import { buildWhatsAppUrl } from '../utils/contact';
import PWAInstallButton from './PWAInstallButton';

const FloatingActions = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [hasAutoOpened, setHasAutoOpened] = useState(false);
    const { theme, setTheme } = useTheme();
    const { currency, setCurrency } = useCurrency();

    const handleScroll = useCallback(() => {
        const scrollPosition = window.innerHeight + window.scrollY;
        const totalHeight = document.documentElement.scrollHeight;

        if (!hasAutoOpened && scrollPosition >= totalHeight - 20) {
            setIsOpen(true);
            setHasAutoOpened(true);
        }
    }, [hasAutoOpened]);

    useEffect(() => {
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [handleScroll]);

    const actions = [
        {
            icon: MessageCircle,
            href: buildWhatsAppUrl("Hi Wambia! I'd like to discuss a project."),
            external: true,
            color: 'bg-green-600',
            label: 'WhatsApp',
            description: 'Quick chat'
        },
        {
            icon: MessageSquare,
            onClick: () => window.dispatchEvent(new CustomEvent('openChatbot')),
            color: 'bg-zinc-700',
            label: 'AI Assistant',
            description: 'Ask a question'
        },
        {
            icon: Mail,
            href: '/#contact',
            color: 'bg-primary-600',
            label: 'Contact',
            description: 'Send inquiry'
        },
        {
            icon: Briefcase,
            href: '/projects',
            color: 'bg-zinc-800',
            label: 'Projects',
            description: 'View case studies'
        },
    ];

    const themeOptions = [
        { id: 'light' as const, icon: Sun, label: 'Light theme' },
        { id: 'dark' as const, icon: Moon, label: 'Dark theme' },
        { id: 'system' as const, icon: Laptop, label: 'System theme' }
    ];

    return (
        <div className="no-print fixed top-1/2 right-0 -translate-y-1/2 z-[60] flex flex-col items-end pointer-events-none">
            <div className="flex items-center pointer-events-auto">
                <motion.button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? 'Close quick tools' : 'Open quick tools'}
                    aria-expanded={isOpen}
                    className={`group w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-l-2xl shadow-2xl transition-colors duration-300 border-r-0 border ${
                        isOpen ? 'bg-zinc-900 border-zinc-700' : 'bg-primary-600 border-primary-500'
                    }`}
                    whileHover={{ x: -2 }}
                >
                    <motion.div
                        animate={{ rotate: isOpen ? 90 : 360 }}
                        transition={{ duration: isOpen ? 0.2 : 8, repeat: isOpen ? 0 : Infinity, ease: "linear" }}
                        className="text-white"
                    >
                        {isOpen ? <X size={20} /> : <Settings size={20} />}
                    </motion.div>
                </motion.button>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="bg-zinc-900/95 backdrop-blur-xl border-l border-y border-white/10 p-4 md:p-5 shadow-[-20px_0_50px_rgba(0,0,0,0.4)] flex flex-col gap-3 rounded-l-3xl w-56"
                        >
                            <div>
                                <h4 className="text-[11px] font-black uppercase tracking-widest text-primary-400">Quick Tools</h4>
                                <p className="text-[10px] text-white/50">Theme, currency & links</p>
                            </div>

                            {/* Theme Toggles */}
                            <div className="flex gap-1.5 p-1 bg-white/5 rounded-xl" role="group" aria-label="Theme selector">
                                {themeOptions.map((t) => (
                                    <button
                                        key={t.id}
                                        type="button"
                                        aria-label={t.label}
                                        title={t.label}
                                        onClick={() => setTheme(t.id)}
                                        className={`flex-1 flex items-center justify-center p-2 rounded-lg transition-colors ${
                                            theme === t.id ? 'bg-primary-600 text-white' : 'text-white/50 hover:text-white'
                                        }`}
                                    >
                                        <t.icon size={14} />
                                    </button>
                                ))}
                            </div>

                            {/* Currency Toggle */}
                            <div className="flex gap-1.5 p-1 bg-white/5 rounded-xl" role="group" aria-label="Currency selector">
                                {(['KES', 'USD'] as const).map((code) => (
                                    <button
                                        key={code}
                                        type="button"
                                        onClick={() => setCurrency(code)}
                                        className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors ${
                                            currency === code ? 'bg-primary-600 text-white' : 'text-white/50 hover:text-white'
                                        }`}
                                    >
                                        {code}
                                    </button>
                                ))}
                            </div>

                            <PWAInstallButton className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-xl bg-gradient-to-r from-primary-600 to-accent-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-md hover:opacity-90 transition-opacity" />

                            <div className="grid grid-cols-1 gap-1.5 pt-1">
                                {actions.map((action) =>
                                    action.onClick ? (
                                        <button
                                            key={action.label}
                                            type="button"
                                            onClick={() => {
                                                action.onClick();
                                                setIsOpen(false);
                                            }}
                                            className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-white/10 transition-colors text-left"
                                        >
                                            <div className={`w-9 h-9 ${action.color} rounded-lg flex items-center justify-center text-white shrink-0`}>
                                                <action.icon size={17} />
                                            </div>
                                            <div>
                                                <div className="text-[11px] font-bold text-white">{action.label}</div>
                                                <div className="text-[10px] text-white/50">{action.description}</div>
                                            </div>
                                        </button>
                                    ) : action.external ? (
                                        <a
                                            key={action.label}
                                            href={action.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => setIsOpen(false)}
                                            className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-white/10 transition-colors"
                                        >
                                            <div className={`w-9 h-9 ${action.color} rounded-lg flex items-center justify-center text-white shrink-0`}>
                                                <action.icon size={17} />
                                            </div>
                                            <div>
                                                <div className="text-[11px] font-bold text-white">{action.label}</div>
                                                <div className="text-[10px] text-white/50">{action.description}</div>
                                            </div>
                                        </a>
                                    ) : (
                                        <Link
                                            key={action.label}
                                            to={action.href!}
                                            onClick={() => setIsOpen(false)}
                                            className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-white/10 transition-colors"
                                        >
                                            <div className={`w-9 h-9 ${action.color} rounded-lg flex items-center justify-center text-white shrink-0`}>
                                                <action.icon size={17} />
                                            </div>
                                            <div>
                                                <div className="text-[11px] font-bold text-white">{action.label}</div>
                                                <div className="text-[10px] text-white/50">{action.description}</div>
                                            </div>
                                        </Link>
                                    )
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default FloatingActions;
