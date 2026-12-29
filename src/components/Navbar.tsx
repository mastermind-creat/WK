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

    const ActiveIcon = navLinks[activeIndex].icon;

    return (
        <nav aria-label="Main navigation" className="no-print fixed top-0 left-0 right-0 z-[100] flex justify-center md:pt-2 pointer-events-none">
            <div
                className="relative h-[62px] sm:h-[66px] md:h-[70px] lg:h-[74px] w-full md:w-[95%] lg:w-[92%] md:max-w-[1040px] xl:max-w-[1140px] 2xl:max-w-[1240px] rounded-b-[2rem] md:rounded-full shadow-2xl flex items-center justify-between gap-2 md:gap-3 lg:gap-4 px-2 sm:px-4 md:px-5 lg:px-6 pointer-events-auto border-b md:border border-white/10 backdrop-blur-3xl transition-all duration-300 overflow-visible"
                style={{
                    backgroundColor: 'rgba(15, 15, 15, 0.78)',
                    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.35)'
                }}
            >
                {/* Tablet / Desktop Branding */}
                <Link to="/" className="hidden md:flex items-center gap-2.5 lg:gap-3 group shrink-0" aria-label="Wambia Kennedy Home">
                    <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full border-2 border-primary-600 p-0.5 overflow-hidden group-hover:scale-105 transition-transform shrink-0">
                        <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover object-top rounded-full" />
                    </div>
                    <div className="hidden lg:flex flex-col">
                        <span className="text-[11px] font-black uppercase tracking-tight leading-none text-white">Wambia</span>
                        <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-primary-400 leading-none">Kennedy</span>
                    </div>
                </Link>

                {/* Navigation Core - Fluid Equal-Width Grid */}
                <div className="relative flex-1 h-full max-w-[440px] sm:max-w-[540px] md:max-w-[600px] lg:max-w-[620px] xl:max-w-[700px] 2xl:max-w-[760px] mx-auto">
                    {/* Sliding Active Bubble */}
                    <motion.div
                        className="absolute top-0 bottom-0 left-0 pointer-events-none z-20"
                        style={{ width: `${100 / navLinks.length}%` }}
                        animate={{ x: `${activeIndex * 100}%` }}
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    >
                        <div
                            className="absolute -bottom-[20px] sm:-bottom-[22px] md:-bottom-[25px] lg:-bottom-[28px] left-1/2 -translate-x-1/2 w-[42px] h-[42px] sm:w-[46px] sm:h-[46px] md:w-[54px] md:h-[54px] lg:w-[60px] lg:h-[60px] rounded-full border-[4px] lg:border-[5px] flex items-center justify-center shadow-[0_12px_28px_rgba(225,29,72,0.4)]"
                            style={{
                                backgroundColor: 'var(--primary-main)',
                                borderColor: 'var(--bg-main)',
                            }}
                        >
                            <motion.div
                                key={activeIndex}
                                initial={{ scale: 0.6, y: -6 }}
                                animate={{ scale: 1, y: 0 }}
                                className="text-white flex items-center justify-center"
                            >
                                <ActiveIcon className="w-4 h-4 sm:w-[17px] sm:h-[17px] md:w-[20px] md:h-[20px] lg:w-[22px] lg:h-[22px]" strokeWidth={2.5} />
                            </motion.div>
                        </div>
                    </motion.div>

                    <ul className="grid grid-cols-8 h-full w-full list-none p-0 m-0 relative z-10">
                        {navLinks.map((link, idx) => {
                            const isActive = activeIndex === idx;
                            return (
                                <li key={link.name} className="h-full min-w-0">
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
                                            <link.icon className="w-[15px] h-[15px] sm:w-[17px] sm:h-[17px] lg:w-[18px] lg:h-[18px]" strokeWidth={2.2} />
                                            <span className="hidden md:block text-[8px] font-bold uppercase tracking-wider leading-none opacity-80 whitespace-nowrap">
                                                {link.name}
                                            </span>
                                        </motion.div>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* Tablet / Desktop Currency Switch */}
                <div className="hidden md:flex items-center gap-2 shrink-0">
                    <div className="flex items-center p-1 rounded-full bg-white/10 border border-white/10" role="group" aria-label="Currency selector">
                        {(['KES', 'USD'] as const).map((code) => (
                            <button
                                key={code}
                                type="button"
                                onClick={() => setCurrency(code)}
                                className={`px-2 lg:px-2.5 py-1 rounded-full text-[9px] lg:text-[10px] font-bold uppercase tracking-wider transition-colors ${
                                    currency === code ? 'bg-primary-600 text-white' : 'text-zinc-300 hover:text-white'
                                }`}
                            >
                                {code}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
