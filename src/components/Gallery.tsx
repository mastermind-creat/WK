import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Cake, Laptop, Trophy, Briefcase, ArrowRight, Sparkles, ChevronLeft, ChevronRight, X, MessageCircle, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import { galleryItems, type GalleryItem } from '../data/portfolio';
import { buildWhatsAppUrl } from '../utils/contact';

const ICON_MAP: Record<string, LucideIcon> = {
    palette: Palette,
    cake: Cake,
    'laptop-code': Laptop,
    trophy: Trophy,
    briefcase: Briefcase
};

const Gallery = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== 'undefined' ? window.innerWidth < 768 : false
    );

    const displayItems = galleryItems;

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (!selectedItem) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelectedItem(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [selectedItem]);

    const handleNext = useCallback(() => {
        setCurrentIndex((prev) => (prev + 1) % displayItems.length);
    }, [displayItems.length]);

    const handlePrev = useCallback(() => {
        setCurrentIndex((prev) => (prev - 1 + displayItems.length) % displayItems.length);
    }, [displayItems.length]);

    useEffect(() => {
        if (!isAutoPlaying || selectedItem) return;
        const interval = window.setInterval(handleNext, 5000);
        return () => window.clearInterval(interval);
    }, [isAutoPlaying, selectedItem, handleNext]);

    return (
        <section id="gallery" className="section-padding relative overflow-hidden" style={{ backgroundColor: 'var(--bg-main)' }}>
            <div className="container-custom relative z-10">
                <motion.div
                    className="text-center mb-12 md:mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border mb-4"
                        style={{ borderColor: 'var(--border-main)' }}
                    >
                        <Sparkles className="w-3.5 h-3.5 text-primary-500" />
                        <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                            Visual Showcase
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-black mb-3 gradient-text">Design Gallery</h2>
                    <p className="max-w-xl mx-auto text-sm md:text-base" style={{ color: 'var(--text-muted)' }}>
                        Logos, posters, branding concepts, and interface artwork crafted for clients and campaigns.
                    </p>
                </motion.div>

                {/* 3D Carousel */}
                <div className="relative h-[360px] md:h-[520px] flex items-center justify-center perspective-[1000px] mb-12">
                    <div className="relative w-full max-w-4xl h-full flex items-center justify-center">
                        {displayItems.map((item, idx) => {
                            const IconComponent = ICON_MAP[item.icon] || Palette;
                            const isCenter = idx === currentIndex;
                            const isLeft = idx === (currentIndex - 1 + displayItems.length) % displayItems.length;
                            const isRight = idx === (currentIndex + 1) % displayItems.length;

                            if (!isCenter && !isLeft && !isRight) return null;

                            let x = 0;
                            let scale = 0.78;
                            let z = -100;
                            let opacity = 0.65;
                            let rotateY = 0;
                            let zIndex = 20;

                            if (isCenter) {
                                scale = 1;
                                z = 0;
                                opacity = 1;
                                zIndex = 30;
                            } else if (isLeft) {
                                x = isMobile ? -90 : -170;
                                rotateY = 28;
                            } else if (isRight) {
                                x = isMobile ? 90 : 170;
                                rotateY = -28;
                            }

                            return (
                                <motion.div
                                    key={item.title}
                                    className="absolute w-[250px] md:w-[390px] h-[330px] md:h-[490px] rounded-3xl overflow-hidden border shadow-2xl cursor-pointer"
                                    style={{
                                        borderColor: 'var(--border-main)',
                                        backgroundColor: 'var(--bg-surface)',
                                        zIndex
                                    }}
                                    initial={false}
                                    animate={{ x, scale, z, opacity, rotateY }}
                                    transition={{ type: "spring", stiffness: 280, damping: 28 }}
                                    onClick={() => (isCenter ? setSelectedItem(item) : setCurrentIndex(idx))}
                                    onMouseEnter={() => setIsAutoPlaying(false)}
                                    onMouseLeave={() => setIsAutoPlaying(true)}
                                >
                                    <div className="relative w-full h-full">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            loading="lazy"
                                            className="w-full h-full object-cover"
                                        />
                                        <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent transition-opacity duration-300 ${isCenter ? 'opacity-100' : 'opacity-45'}`} />

                                        {isCenter && (
                                            <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-end">
                                                <div className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center mb-3 text-white border border-white/20">
                                                    <IconComponent size={20} />
                                                </div>
                                                <h3 className="text-xl md:text-2xl font-black text-white mb-1">{item.title}</h3>
                                                <p className="text-white/80 text-xs md:text-sm line-clamp-2 mb-4">{item.description}</p>
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setSelectedItem(item);
                                                    }}
                                                    className="w-max px-5 py-2.5 bg-primary-600 text-white rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-primary-700 transition-colors"
                                                >
                                                    View Detail
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            );
                        })}

                        {/* Navigation Arrows */}
                        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2 md:px-4 z-[40] pointer-events-none">
                            <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                                aria-label="Previous design"
                                className="pointer-events-auto w-11 h-11 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-primary-600 transition-colors"
                            >
                                <ChevronLeft size={22} />
                            </button>
                            <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); handleNext(); }}
                                aria-label="Next design"
                                className="pointer-events-auto w-11 h-11 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-primary-600 transition-colors"
                            >
                                <ChevronRight size={22} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* View All CTA */}
                <div className="text-center">
                    <Link
                        to="/gallery"
                        className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-600 text-white font-bold text-xs md:text-sm uppercase tracking-wider rounded-xl hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/20 group"
                    >
                        View Full Gallery ({displayItems.length})
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedItem && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
                        onClick={() => setSelectedItem(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.94, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.94, opacity: 0 }}
                            className="relative max-w-4xl w-full flex flex-col items-center gap-4"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                type="button"
                                onClick={() => setSelectedItem(null)}
                                aria-label="Close image preview"
                                className="absolute -top-2 right-0 w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-primary-600 transition-colors z-10"
                            >
                                <X size={20} />
                            </button>

                            <img
                                src={selectedItem.image}
                                alt={selectedItem.title}
                                className="max-h-[70vh] w-auto object-contain rounded-2xl border border-white/10 shadow-2xl"
                            />

                            <div className="text-center space-y-2">
                                <h3 className="text-xl md:text-2xl font-black text-white">{selectedItem.title}</h3>
                                <p className="text-sm text-white/75">{selectedItem.description}</p>
                                <a
                                    href={buildWhatsAppUrl(`Hi Wambia! I saw "${selectedItem.title}" in your design gallery and would like to inquire about similar work.`)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 mt-2 px-5 py-2.5 bg-primary-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-primary-700 transition-colors"
                                >
                                    <MessageCircle size={15} /> Request Similar Design
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Gallery;
