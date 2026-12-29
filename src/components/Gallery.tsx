import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight,
    Sparkles,
    ChevronLeft,
    ChevronRight,
    X,
    MessageCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
    useState,
    useEffect,
    useRef,
    useCallback,
    type PointerEvent as ReactPointerEvent,
} from 'react';
import { galleryItems } from '../data/portfolio';
import { buildWhatsAppUrl } from '../utils/contact';

const TOTAL = galleryItems.length;
const DRAG_THRESHOLD_PX = 6;
const AUTO_DRIFT_SPEED = 0.24; // posters per second, right -> left

const wrapOffset = (raw: number, total: number) => {
    let v = ((raw % total) + total) % total;
    if (v > total / 2) v -= total;
    return v;
};

const Gallery = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const leftCardsRef = useRef<(HTMLButtonElement | null)[]>([]);
    const rightCardsRef = useRef<(HTMLButtonElement | null)[]>([]);

    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== 'undefined' ? window.innerWidth < 768 : false
    );

    const stateRef = useRef({
        offset: 0,
        velocity: 0,
        isHovered: false,
        isPointerDown: false,
        isDragging: false,
        dragMoved: false,
        pointerId: -1,
        startX: 0,
        startY: 0,
        lastX: 0,
        lastTime: 0,
        inView: true,
        reducedMotion: false,
        isMobile: false,
        lightboxOpen: false,
    });

    useEffect(() => {
        stateRef.current.isMobile = isMobile;
    }, [isMobile]);

    useEffect(() => {
        stateRef.current.lightboxOpen = selectedIndex !== null;
    }, [selectedIndex]);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleNext = useCallback(() => {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % TOTAL));
    }, []);

    const handlePrev = useCallback(() => {
        setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + TOTAL) % TOTAL));
    }, []);

    useEffect(() => {
        if (selectedIndex === null) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelectedIndex(null);
            else if (e.key === 'ArrowRight') handleNext();
            else if (e.key === 'ArrowLeft') handlePrev();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [selectedIndex, handleNext, handlePrev]);

    useEffect(() => {
        const mediaQuery =
            typeof window.matchMedia === 'function'
                ? window.matchMedia('(prefers-reduced-motion: reduce)')
                : null;

        const syncReducedMotion = () => {
            stateRef.current.reducedMotion = Boolean(mediaQuery?.matches);
            if (stateRef.current.reducedMotion) {
                stateRef.current.velocity = 0;
            }
        };
        syncReducedMotion();

        if (mediaQuery) {
            if (typeof mediaQuery.addEventListener === 'function') {
                mediaQuery.addEventListener('change', syncReducedMotion);
            } else {
                mediaQuery.addListener(syncReducedMotion);
            }
        }

        const observer =
            typeof IntersectionObserver === 'function'
                ? new IntersectionObserver(
                      ([entry]) => {
                          stateRef.current.inView = entry.isIntersecting;
                      },
                      { rootMargin: '120px 0px' }
                  )
                : null;

        if (sectionRef.current && observer) {
            observer.observe(sectionRef.current);
        }

        const applyArcTransforms = () => {
            const s = stateRef.current;
            const mobile = s.isMobile;
            const stageWidth = stageRef.current?.clientWidth || (mobile ? 360 : 1200);

            // Desktop shows ~7 posters, mobile shows ~3 posters along a concave arc
            const visibleHalf = mobile ? 1.95 : 3.95;
            const spacing = mobile
                ? Math.min(138, Math.max(112, stageWidth * 0.34))
                : Math.min(198, Math.max(150, stageWidth * 0.155));
            const maxAngle = mobile ? 34 : 38;
            const depthRange = mobile ? 110 : 210;

            for (let i = 0; i < TOTAL; i++) {
                const u = wrapOffset(i - s.offset, TOTAL);
                const absU = Math.abs(u);
                const visible = absU <= visibleHalf + 0.65;

                const leftEl = leftCardsRef.current[i];
                const rightEl = rightCardsRef.current[i];

                if (!visible) {
                    if (leftEl) {
                        leftEl.style.opacity = '0';
                        leftEl.style.visibility = 'hidden';
                    }
                    if (rightEl) {
                        rightEl.style.opacity = '0';
                        rightEl.style.visibility = 'hidden';
                    }
                    continue;
                }

                const t = Math.min(1, absU / (mobile ? 1.55 : 3.1));
                const curve = Math.pow(t, 1.35);

                // Slightly compressed x progression at edges for authentic concave wrap feel
                const x = u * spacing * (1 - 0.03 * t);
                // Small & flat in the middle; larger & angled inward at the edges
                const scale = 0.8 + curve * 0.34;
                const rotateY = -Math.sign(u) * Math.min(maxAngle, curve * maxAngle);
                const z = -depthRange * (1 - curve * 0.95);
                const zIndex = Math.round(10 + curve * 40);

                // Smooth fade out past outer arc edge
                const edgeFadeStart = visibleHalf - 0.35;
                const opacity =
                    absU <= edgeFadeStart
                        ? 1
                        : Math.max(0, 1 - (absU - edgeFadeStart) / 0.95);

                const transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), -50%, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
                const opacityStr = opacity.toFixed(3);
                const zStr = String(zIndex);

                if (leftEl) {
                    leftEl.style.visibility = 'visible';
                    leftEl.style.transform = transform;
                    leftEl.style.opacity = opacityStr;
                    leftEl.style.zIndex = zStr;
                }
                if (rightEl) {
                    rightEl.style.visibility = 'visible';
                    rightEl.style.transform = transform;
                    rightEl.style.opacity = opacityStr;
                    rightEl.style.zIndex = zStr;
                }
            }
        };

        let rafId = 0;
        let lastFrame = performance.now();

        const tick = (now: number) => {
            const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
            lastFrame = now;
            const s = stateRef.current;

            if (s.inView && !s.lightboxOpen) {
                if (!s.isDragging) {
                    if (Math.abs(s.velocity) > 0.01) {
                        // Momentum decay from drag/swipe
                        s.offset += s.velocity * dt;
                        s.velocity *= Math.exp(-3.2 * dt);
                        if (Math.abs(s.velocity) < 0.015) s.velocity = 0;
                    } else if (!s.isHovered && !s.reducedMotion) {
                        // Slow endless drift from right to left
                        s.offset += AUTO_DRIFT_SPEED * dt;
                    }
                }
                applyArcTransforms();
            }

            rafId = requestAnimationFrame(tick);
        };

        applyArcTransforms();
        rafId = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(rafId);
            observer?.disconnect();
            if (mediaQuery) {
                if (typeof mediaQuery.removeEventListener === 'function') {
                    mediaQuery.removeEventListener('change', syncReducedMotion);
                } else {
                    mediaQuery.removeListener(syncReducedMotion);
                }
            }
        };
    }, []);

    const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        const s = stateRef.current;
        s.isPointerDown = true;
        s.isDragging = false;
        s.dragMoved = false;
        s.pointerId = e.pointerId;
        s.startX = e.clientX;
        s.startY = e.clientY;
        s.lastX = e.clientX;
        s.lastTime = performance.now();
        s.velocity = 0;
    };

    const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
        const s = stateRef.current;
        if (!s.isPointerDown || e.pointerId !== s.pointerId) return;

        const dxTotal = e.clientX - s.startX;
        const dyTotal = e.clientY - s.startY;

        if (!s.isDragging) {
            // Preserve vertical page scrolling on phones
            if (Math.abs(dyTotal) > Math.abs(dxTotal) && Math.abs(dyTotal) > DRAG_THRESHOLD_PX) {
                s.isPointerDown = false;
                s.pointerId = -1;
                return;
            }
            if (Math.abs(dxTotal) > DRAG_THRESHOLD_PX) {
                s.isDragging = true;
                s.dragMoved = true;
                e.currentTarget.setPointerCapture?.(e.pointerId);
            } else {
                return;
            }
        }

        const now = performance.now();
        const dt = Math.max(0.008, (now - s.lastTime) / 1000);
        const dx = e.clientX - s.lastX;
        const stageWidth = stageRef.current?.clientWidth || (s.isMobile ? 360 : 1200);
        const pxPerPoster = s.isMobile
            ? Math.min(138, Math.max(112, stageWidth * 0.34))
            : Math.min(198, Math.max(150, stageWidth * 0.155));

        const deltaOffset = -dx / pxPerPoster;
        s.offset += deltaOffset;
        if (!s.reducedMotion) {
            const instVel = deltaOffset / dt;
            s.velocity = s.velocity * 0.4 + instVel * 0.6;
        }

        s.lastX = e.clientX;
        s.lastTime = now;
    };

    const finishPointer = (e: ReactPointerEvent<HTMLDivElement>) => {
        const s = stateRef.current;
        if (!s.isPointerDown || e.pointerId !== s.pointerId) return;

        const wasDragging = s.isDragging;
        s.isPointerDown = false;
        s.isDragging = false;
        s.pointerId = -1;

        if (wasDragging) {
            try {
                e.currentTarget.releasePointerCapture?.(e.pointerId);
            } catch {
                // Already released
            }
            if (s.reducedMotion) {
                s.velocity = 0;
            } else {
                s.velocity = Math.max(-7, Math.min(7, s.velocity));
            }
        }
    };

    const handlePosterClick = (idx: number) => {
        if (stateRef.current.dragMoved) {
            stateRef.current.dragMoved = false;
            return;
        }
        setSelectedIndex(idx);
    };

    const selectedItem = selectedIndex !== null ? galleryItems[selectedIndex] : null;

    const renderPosterArc = (side: 'left' | 'right') => {
        const isLeft = side === 'left';
        return (
            <div
                aria-hidden={!isLeft ? undefined : true}
                className="absolute inset-0 overflow-hidden"
                style={{
                    clipPath: isLeft ? 'inset(0 50% 0 0)' : 'inset(0 0 0 50%)',
                    perspective: isMobile ? '760px' : '1050px',
                    perspectiveOrigin: '50% 50%',
                }}
            >
                <div
                    className="relative w-full h-full"
                    style={{ transformStyle: 'preserve-3d' }}
                >
                    {galleryItems.map((item, idx) => (
                        <button
                            key={`${side}-${item.title}`}
                            type="button"
                            tabIndex={isLeft ? -1 : 0}
                            aria-label={`View ${item.title} in full color`}
                            ref={(el) => {
                                if (isLeft) leftCardsRef.current[idx] = el;
                                else rightCardsRef.current[idx] = el;
                            }}
                            onClick={() => handlePosterClick(idx)}
                            className="absolute top-1/2 left-1/2 w-[132px] h-[190px] sm:w-[154px] sm:h-[222px] md:w-[186px] md:h-[268px] lg:w-[206px] lg:h-[296px] rounded-2xl overflow-hidden border border-white/12 shadow-[0_20px_50px_rgba(0,0,0,0.55)] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C42] will-change-transform bg-[#120e0c]"
                            style={{
                                transformStyle: 'preserve-3d',
                                backfaceVisibility: 'hidden',
                            }}
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                loading="lazy"
                                draggable={false}
                                className={`w-full h-full object-cover pointer-events-none ${
                                    isLeft ? 'grayscale contrast-[1.12] brightness-[0.88]' : ''
                                }`}
                            />

                            {/* Dot-halftone overlay strictly on grayscale left half */}
                            {isLeft && (
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-0 pointer-events-none opacity-65 mix-blend-multiply"
                                    style={{
                                        backgroundImage:
                                            'radial-gradient(rgba(10, 8, 7, 0.78) 1.05px, transparent 1.15px)',
                                        backgroundSize: '4px 4px',
                                    }}
                                />
                            )}

                            {/* Subtle bottom caption gradient */}
                            <div
                                aria-hidden="true"
                                className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/35 to-transparent text-left pointer-events-none"
                            >
                                <div className="text-[10px] md:text-[11px] font-bold text-white truncate">
                                    {item.title}
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <section
            ref={sectionRef}
            id="gallery"
            className="section-padding relative overflow-hidden"
            style={{ backgroundColor: 'var(--bg-main)' }}
        >
            <div className="container-custom relative z-10">
                <motion.div
                    className="text-center mb-10 md:mb-14"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border mb-4"
                        style={{ borderColor: 'var(--border-main)' }}
                    >
                        <Sparkles className="w-3.5 h-3.5 text-primary-500" />
                        <span
                            className="text-[11px] font-bold uppercase tracking-wider"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            Visual Showcase
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-black mb-3 gradient-text">
                        Design Gallery
                    </h2>
                    <p
                        className="max-w-xl mx-auto text-sm md:text-base"
                        style={{ color: 'var(--text-muted)' }}
                    >
                        Logos, posters, branding concepts, and interface artwork crafted for clients and campaigns.
                    </p>
                </motion.div>
            </div>

            {/* Curved 3D Poster Wall Stage (full-bleed width for concave depth) */}
            <div
                ref={stageRef}
                role="region"
                aria-label="Interactive curved 3D poster gallery. Drag sideways to scroll, tap a poster to inspect in full color."
                onMouseEnter={() => {
                    stateRef.current.isHovered = true;
                }}
                onMouseLeave={() => {
                    stateRef.current.isHovered = false;
                }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={finishPointer}
                onPointerCancel={finishPointer}
                className="relative w-full h-[270px] sm:h-[310px] md:h-[370px] lg:h-[420px] mb-8 md:mb-12 cursor-grab active:cursor-grabbing touch-pan-y select-none overflow-hidden"
            >
                {/* Soft Edge Vignettes blending the outer arc into section background */}
                <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-10 sm:w-20 md:w-28 z-30 pointer-events-none"
                    style={{
                        background:
                            'linear-gradient(to right, var(--bg-main) 0%, transparent 100%)',
                    }}
                />
                <div
                    aria-hidden="true"
                    className="absolute inset-y-0 right-0 w-10 sm:w-20 md:w-28 z-30 pointer-events-none"
                    style={{
                        background:
                            'linear-gradient(to left, var(--bg-main) 0%, transparent 100%)',
                    }}
                />

                {/* Right Half: Full Color Curved Arc */}
                {renderPosterArc('right')}

                {/* Left Half: Grayscale + Dot-Halftone Curved Arc */}
                {renderPosterArc('left')}

                {/* Glowing Vertical Center Divider Line (Red -> Orange) */}
                <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[36px] z-40 pointer-events-none flex justify-center"
                >
                    {/* Soft glow halo behind the line */}
                    <div
                        className="absolute inset-y-2 w-8 opacity-65"
                        style={{
                            background:
                                'linear-gradient(to bottom, transparent 0%, rgba(225,29,72,0.45) 20%, rgba(249,115,22,0.5) 55%, rgba(245,158,11,0.4) 80%, transparent 100%)',
                            filter: 'blur(12px)',
                        }}
                    />
                    {/* Razor-thin vertical red-to-orange line */}
                    <div
                        className="relative w-[2px] h-full rounded-full"
                        style={{
                            background:
                                'linear-gradient(to bottom, transparent 0%, #e11d48 18%, #FF5A36 52%, #f97316 82%, transparent 100%)',
                            boxShadow: '0 0 14px rgba(255, 90, 54, 0.85)',
                        }}
                    />
                </div>
            </div>

            <div className="container-custom relative z-10 text-center space-y-5">
                <p
                    className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]"
                    style={{ color: 'var(--text-muted)' }}
                >
                    Drag to browse · Tap any poster to view full color
                </p>

                {/* View Full Gallery CTA */}
                <div>
                    <Link
                        to="/gallery"
                        className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-600 text-white font-bold text-xs md:text-sm uppercase tracking-wider rounded-xl hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/20 group"
                    >
                        View full gallery
                        <ArrowRight
                            size={16}
                            className="group-hover:translate-x-1 transition-transform"
                        />
                    </Link>
                </div>
            </div>

            {/* Full-Screen Full-Color Lightbox Modal */}
            <AnimatePresence>
                {selectedItem && selectedIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[120] bg-black/92 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
                        onClick={() => setSelectedIndex(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.94, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.94, opacity: 0 }}
                            className="relative max-w-5xl w-full flex flex-col items-center gap-4"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button */}
                            <button
                                type="button"
                                onClick={() => setSelectedIndex(null)}
                                aria-label="Close image preview"
                                className="absolute -top-2 right-0 w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-primary-600 transition-colors z-20"
                            >
                                <X size={20} />
                            </button>

                            {/* Previous / Next Controls */}
                            <button
                                type="button"
                                onClick={handlePrev}
                                aria-label="Previous poster"
                                className="fixed md:absolute left-2 sm:left-4 md:left-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/65 border border-white/20 text-white flex items-center justify-center hover:bg-primary-600 transition-colors z-20"
                            >
                                <ChevronLeft size={22} />
                            </button>

                            <button
                                type="button"
                                onClick={handleNext}
                                aria-label="Next poster"
                                className="fixed md:absolute right-2 sm:right-4 md:right-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/65 border border-white/20 text-white flex items-center justify-center hover:bg-primary-600 transition-colors z-20"
                            >
                                <ChevronRight size={22} />
                            </button>

                            <img
                                src={selectedItem.image}
                                alt={selectedItem.title}
                                className="max-h-[68vh] w-auto max-w-[88vw] md:max-w-[78%] object-contain rounded-2xl border border-white/10 shadow-2xl"
                            />

                            <div className="text-center space-y-2 max-w-xl px-4">
                                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF8C42]">
                                    {selectedIndex + 1} / {TOTAL}
                                </div>
                                <h3 className="text-xl md:text-2xl font-black text-white">
                                    {selectedItem.title}
                                </h3>
                                <p className="text-sm text-white/75">{selectedItem.description}</p>
                                <a
                                    href={buildWhatsAppUrl(
                                        `Hi Wambia! I saw "${selectedItem.title}" in your design gallery and would like to inquire about similar work.`
                                    )}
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
