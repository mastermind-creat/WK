import { useState, useEffect, useMemo } from 'react';
import {
    Home, User, Zap, Layers, Image,
    BookOpen, Tag, Mail
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { profile } from '../data/portfolio';
import { useCurrency } from '../context/CurrencyContext';

const Navbar = () => {
    const location = useLocation();
    const { currency, setCurrency } = useCurrency();
    const [activeIndex, setActiveIndex] = useState(0);
    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== 'undefined' ? window.innerWidth < 1024 : false
    );

    const navLinks = useMemo(
        () => [
            { name: 'Home', href: '/#home', icon: Home },
            { name: 'About', href: '/#about', icon: User },
            { name: 'Services', href: '/#services', icon: Zap },
            { name: 'Projects', href: '/projects', icon: Layers },
            { name: 'Gallery', href: '/gallery', icon: Image },
            { name: 'Blog', href: '/blog', icon: BookOpen },
            { name: 'Pricing', href: '/#pricing', icon: Tag },
            { name: 'Contact', href: '/#contact', icon: Mail },
        ],
        []
    );

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        window.addEventListener('resize', checkMobile);

        const handleScroll = () => {
            if (location.pathname === '/' || location.pathname === '') {
                const headerOffset = 120;
                const scrollPosition = window.scrollY + headerOffset;

                for (let i = navLinks.length - 1; i >= 0; i--) {
                    const link = navLinks[i];
                    const sectionId = link.name.toLowerCase();
                    const section = document.getElementById(sectionId);
                    if (section) {
                        const { offsetTop, offsetHeight } = section;
                        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                            setActiveIndex(i);
                            return;
                        }
                    }
                }
            }
        };

        const routeIndex =
            location.pathname !== '/' && location.pathname !== ''
                ? navLinks.findIndex((link) => {
                      if (link.href.startsWith('/#')) return false;
                      return location.pathname.startsWith(link.href);
                  })
                : -1;

        const frame = requestAnimationFrame(() => {
            if (routeIndex !== -1) {
                setActiveIndex(routeIndex);
            } else {
                handleScroll();
            }
        });

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('resize', checkMobile);
            window.removeEventListener('scroll', handleScroll);
        };
    }, [location, navLinks]);

    const handleNavClick = (href: string, index: number) => {
        setActiveIndex(index);
        if (href.startsWith('/#') && location.pathname === '/') {
            const id = href.split('#')[1];
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    const itemWidth = isMobile ? 40 : 66;

    return (
        <nav aria-label="Main navigation" className="no-print fixed top-0 left-0 right-0 z-[100] flex justify-center pointer-events-none">
            <div
                className="relative h-[64px] lg:h-[74px] rounded-b-[2rem] lg:rounded-full shadow-2xl flex items-center justify-between px-3 lg:px-6 pointer-events-auto border-b lg:border border-white/10 backdrop-blur-3xl transition-all duration-300 overflow-visible"
                style={{
                    backgroundColor: 'rgba(15, 15, 15, 0.78)',
                    width: isMobile ? '100%' : '92%',
                    maxWidth: isMobile ? 'none' : '1040px',
                    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.35)'
                }}
            >
                {/* Desktop Branding */}
                {!isMobile && (
                    <Link to="/" className="flex items-center gap-3 group mr-2 shrink-0" aria-label="Wambia Kennedy Home">
                        <div className="w-10 h-10 rounded-full border-2 border-primary-600 p-0.5 overflow-hidden group-hover:scale-105 transition-transform">
                            <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover rounded-full" />
                        </div>
                        <div className="hidden xl:flex flex-col">
                            <span className="text-[11px] font-black uppercase tracking-tight leading-none text-white">Wambia</span>
                            <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-primary-400 leading-none">Kennedy</span>
                        </div>
                    </Link>
                )}

                {/* Navigation Core */}
                <div className="relative flex flex-1 justify-center h-full">
                    <div className="absolute inset-x-0 h-full flex justify-center pointer-events-none">
                        <motion.div
                            className="relative h-full"
                            animate={{ x: (activeIndex - (navLinks.length - 1) / 2) * itemWidth }}
                            transition={{ type: "spring", stiffness: 350, damping: 30 }}
                            style={{ width: `${itemWidth}px` }}
                        >
                            <div
                                className="absolute -bottom-[20px] lg:-bottom-[28px] left-1/2 -translate-x-1/2 w-[44px] h-[44px] lg:w-[60px] lg:h-[60px] rounded-full border-[4px] lg:border-[5px] z-20 flex items-center justify-center shadow-[0_12px_28px_rgba(225,29,72,0.4)]"
                                style={{
                                    backgroundColor: 'var(--primary-main)',
                                    borderColor: 'var(--bg-main)',
                                }}
                            >
                                <motion.div
                                    key={activeIndex}
                                    initial={{ scale: 0.6, y: -6 }}
                                    animate={{ scale: 1, y: 0 }}
                                    className="text-white"
                                >
                                    {(() => {
                                        const Icon = navLinks[activeIndex].icon;
                                        return <Icon size={isMobile ? 16 : 22} strokeWidth={2.5} />;
                                    })()}
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>

                    <ul className="flex items-center justify-center list-none p-0 m-0 z-10 w-full">
                        {navLinks.map((link, idx) => {
                            const isActive = activeIndex === idx;
                            return (
                                <li key={link.name} style={{ width: `${itemWidth}px` }} className="h-full">
                                    <Link
                                        to={link.href}
                                        onClick={() => handleNavClick(link.href, idx)}
                                        aria-label={link.name}
                                        title={link.name}
                                        aria-current={isActive ? 'page' : undefined}
                                        className="flex flex-col items-center justify-center w-full h-full group relative"
                                    >
                                        <motion.div
                                            animate={{
                                                y: isActive ? -80 : 4,
                                                opacity: isActive ? 0 : 0.72,
                                                scale: isActive ? 0.3 : 1
                                            }}
                                            transition={{ duration: 0.25, ease: "easeOut" }}
                                            className="text-white group-hover:opacity-100 transition-opacity flex flex-col items-center gap-0.5"
                                        >
                                            <link.icon size={isMobile ? 15 : 18} strokeWidth={2.2} />
                                            {!isMobile && (
                                                <span className="text-[8px] font-bold uppercase tracking-wider leading-none opacity-80">
                                                    {link.name}
                                                </span>
                                            )}
                                        </motion.div>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* Desktop Currency Switch */}
                {!isMobile && (
                    <div className="flex items-center gap-2 shrink-0 ml-2">
                        <div className="flex items-center p-1 rounded-full bg-white/10 border border-white/10" role="group" aria-label="Currency selector">
                            {(['KES', 'USD'] as const).map((code) => (
                                <button
                                    key={code}
                                    type="button"
                                    onClick={() => setCurrency(code)}
                                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-colors ${
                                        currency === code ? 'bg-primary-600 text-white' : 'text-zinc-300 hover:text-white'
                                    }`}
                                >
                                    {code}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
