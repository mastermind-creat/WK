import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { Github, ArrowUpRight, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio';

const CARD_WIDTH = 260;
const CARD_HEIGHT = 390;

const FRONT_BACK_BOUNDARY = 90;
const DRAG_THRESHOLD_PX = 6;

const normalizeDegrees = (deg: number) => ((deg % 360) + 360) % 360;

const IDBadge = () => {
    const pendulumRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const frontGlareRef = useRef<HTMLDivElement>(null);
    const backGlareRef = useRef<HTMLDivElement>(null);

    const [isBackVisible, setIsBackVisible] = useState(false);

    const physicsRef = useRef({
        pendulumAngle: 0,
        pendulumVel: 0,
        spinAngle: 0,
        spinVel: 0,
        targetAngle: 0,
        isSettling: false,
        isDragging: false,
        isPointerDown: false,
        dragMoved: false,
        pointerId: -1,
        startX: 0,
        startY: 0,
        lastX: 0,
        lastTime: 0,
        idleTime: 0,
        facingBack: false,
        reducedMotion: false,
    });

    useEffect(() => {
        const mediaQuery =
            typeof window.matchMedia === 'function'
                ? window.matchMedia('(prefers-reduced-motion: reduce)')
                : null;

        const syncReducedMotion = () => {
            physicsRef.current.reducedMotion = Boolean(mediaQuery?.matches);
            if (physicsRef.current.reducedMotion && pendulumRef.current) {
                physicsRef.current.pendulumAngle = 0;
                physicsRef.current.pendulumVel = 0;
                pendulumRef.current.style.transform = 'rotate(0deg)';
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

        const applyTransforms = () => {
            const p = physicsRef.current;
            if (pendulumRef.current) {
                pendulumRef.current.style.transform = `rotate(${p.pendulumAngle.toFixed(3)}deg)`;
            }
            if (cardRef.current) {
                cardRef.current.style.transform = `rotateY(${p.spinAngle.toFixed(3)}deg)`;
            }

            const glareShift = Math.sin((p.spinAngle * Math.PI) / 180) * 55;
            if (frontGlareRef.current) {
                frontGlareRef.current.style.transform = `translateX(${glareShift.toFixed(1)}%)`;
            }
            if (backGlareRef.current) {
                backGlareRef.current.style.transform = `translateX(${(-glareShift).toFixed(1)}%)`;
            }

            const norm = normalizeDegrees(p.spinAngle);
            const nowBack = norm > FRONT_BACK_BOUNDARY && norm < 360 - FRONT_BACK_BOUNDARY;
            if (nowBack !== p.facingBack) {
                p.facingBack = nowBack;
                setIsBackVisible(nowBack);
            }
        };

        let rafId = 0;
        let lastFrame = performance.now();

        const tick = (now: number) => {
            const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
            lastFrame = now;
            const p = physicsRef.current;

            if (p.reducedMotion) {
                // Keep static except direct snap angle updates
                if (p.isSettling) {
                    p.spinAngle = p.targetAngle;
                    p.spinVel = 0;
                    p.isSettling = false;
                }
                p.pendulumAngle = 0;
                p.pendulumVel = 0;
                applyTransforms();
                rafId = requestAnimationFrame(tick);
                return;
            }

            // Pendulum physics with subtle idle sway
            p.idleTime += dt;
            const idleTarget =
                Math.sin(p.idleTime * 1.15) * 2.2 + Math.sin(p.idleTime * 0.53) * 0.85;
            const pendulumStiffness = 18;
            const pendulumDamping = 2.6;
            const pendulumAcc =
                (idleTarget - p.pendulumAngle) * pendulumStiffness -
                p.pendulumVel * pendulumDamping;
            p.pendulumVel += pendulumAcc * dt;
            p.pendulumAngle += p.pendulumVel * dt;
            if (p.pendulumAngle > 22) {
                p.pendulumAngle = 22;
                p.pendulumVel *= -0.35;
            } else if (p.pendulumAngle < -22) {
                p.pendulumAngle = -22;
                p.pendulumVel *= -0.35;
            }

            // Card 3D spin physics
            if (!p.isDragging) {
                if (p.isSettling) {
                    const spinStiffness = 42;
                    const spinDamping = 7.4;
                    const diff = p.targetAngle - p.spinAngle;
                    const spinAcc = diff * spinStiffness - p.spinVel * spinDamping;
                    p.spinVel += spinAcc * dt;
                    p.spinAngle += p.spinVel * dt;

                    if (Math.abs(diff) < 0.15 && Math.abs(p.spinVel) < 0.5) {
                        p.spinAngle = p.targetAngle;
                        p.spinVel = 0;
                        p.isSettling = false;
                    }
                } else if (Math.abs(p.spinVel) > 0.1) {
                    // Momentum decay before settling cleanly onto front or back
                    p.spinAngle += p.spinVel * dt;
                    p.spinVel *= Math.exp(-2.8 * dt);

                    if (Math.abs(p.spinVel) < 110) {
                        p.targetAngle = Math.round(p.spinAngle / 180) * 180;
                        p.isSettling = true;
                    }
                }
            }

            applyTransforms();
            rafId = requestAnimationFrame(tick);
        };

        applyTransforms();
        rafId = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(rafId);
            if (mediaQuery) {
                if (typeof mediaQuery.removeEventListener === 'function') {
                    mediaQuery.removeEventListener('change', syncReducedMotion);
                } else {
                    mediaQuery.removeListener(syncReducedMotion);
                }
            }
        };
    }, []);

    const flipBadge = () => {
        const p = physicsRef.current;
        const currentHalfTurns = Math.round(p.spinAngle / 180);
        const nextHalfTurns = currentHalfTurns + 1;
        p.targetAngle = nextHalfTurns * 180;

        if (p.reducedMotion) {
            p.spinAngle = p.targetAngle % 360;
            p.targetAngle = p.spinAngle;
            p.spinVel = 0;
            p.isSettling = false;
            if (cardRef.current) {
                cardRef.current.style.transform = `rotateY(${p.spinAngle}deg)`;
            }
            const nowBack = normalizeDegrees(p.spinAngle) === 180;
            p.facingBack = nowBack;
            setIsBackVisible(nowBack);
            return;
        }

        p.isSettling = true;
        p.pendulumVel += (currentHalfTurns % 2 === 0 ? 1 : -1) * 18;
    };

    const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
        const target = e.target as HTMLElement | null;
        // Keep links and buttons on the back clickable without triggering a drag
        if (target?.closest('a, button')) {
            return;
        }
        // Only primary mouse button initiates drag
        if (e.pointerType === 'mouse' && e.button !== 0) {
            return;
        }

        const p = physicsRef.current;
        p.isPointerDown = true;
        p.isDragging = false;
        p.dragMoved = false;
        p.pointerId = e.pointerId;
        p.startX = e.clientX;
        p.startY = e.clientY;
        p.lastX = e.clientX;
        p.lastTime = performance.now();
        p.isSettling = false;
    };

    const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
        const p = physicsRef.current;
        if (!p.isPointerDown || e.pointerId !== p.pointerId) return;

        const dxTotal = e.clientX - p.startX;
        const dyTotal = e.clientY - p.startY;

        if (!p.isDragging) {
            // Let vertical touch scrolling win if movement is primarily vertical
            if (Math.abs(dyTotal) > Math.abs(dxTotal) && Math.abs(dyTotal) > DRAG_THRESHOLD_PX) {
                p.isPointerDown = false;
                p.pointerId = -1;
                return;
            }
            if (Math.abs(dxTotal) > DRAG_THRESHOLD_PX) {
                p.isDragging = true;
                p.dragMoved = true;
                p.spinVel = 0;
                e.currentTarget.setPointerCapture?.(e.pointerId);
            } else {
                return;
            }
        }

        const now = performance.now();
        const dt = Math.max(0.008, (now - p.lastTime) / 1000);
        const dx = e.clientX - p.lastX;

        if (p.reducedMotion) {
            p.spinAngle += dx * 0.65;
        } else {
            const deltaDeg = dx * 0.72;
            p.spinAngle += deltaDeg;
            const instVel = deltaDeg / dt;
            p.spinVel = p.spinVel * 0.45 + instVel * 0.55;
            p.pendulumVel += dx * 0.45;
            p.pendulumVel = Math.max(-90, Math.min(90, p.pendulumVel));
        }

        p.lastX = e.clientX;
        p.lastTime = now;
    };

    const finishPointer = (e: PointerEvent<HTMLDivElement>, cancelled: boolean) => {
        const p = physicsRef.current;
        if (!p.isPointerDown || e.pointerId !== p.pointerId) return;

        const wasDragging = p.isDragging;
        const wasMoved = p.dragMoved;

        p.isPointerDown = false;
        p.isDragging = false;
        p.pointerId = -1;

        if (wasDragging) {
            try {
                e.currentTarget.releasePointerCapture?.(e.pointerId);
            } catch {
                // Ignore if capture was already released
            }
        }

        if (cancelled) {
            p.targetAngle = Math.round(p.spinAngle / 180) * 180;
            p.isSettling = true;
            return;
        }

        if (!wasMoved) {
            flipBadge();
            return;
        }

        if (p.reducedMotion) {
            const snapped = Math.round(p.spinAngle / 180) * 180;
            p.spinAngle = snapped;
            p.targetAngle = snapped;
            p.spinVel = 0;
            p.isSettling = false;
            if (cardRef.current) {
                cardRef.current.style.transform = `rotateY(${snapped}deg)`;
            }
            const norm = normalizeDegrees(snapped);
            const nowBack = norm > FRONT_BACK_BOUNDARY && norm < 360 - FRONT_BACK_BOUNDARY;
            p.facingBack = nowBack;
            setIsBackVisible(nowBack);
            return;
        }

        // Clamp extreme spin velocity while keeping lively momentum
        p.spinVel = Math.max(-1400, Math.min(1400, p.spinVel));
        if (Math.abs(p.spinVel) < 110) {
            p.targetAngle = Math.round(p.spinAngle / 180) * 180;
            p.isSettling = true;
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        const target = e.target as HTMLElement | null;
        if (target?.closest('a, button')) {
            return;
        }
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            flipBadge();
        }
    };

    const badgeSkills = profile.skills.slice(0, 6);

    return (
        <div className="flex flex-col items-center w-full select-none">
            {/* Top Anchor Pin (stays cleanly below navbar) */}
            <div className="relative flex flex-col items-center">
                <div
                    aria-hidden="true"
                    className="w-12 h-2.5 rounded-full border shadow-sm z-20"
                    style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-main)',
                    }}
                />

                {/* Pendulum Wrapper */}
                <div
                    ref={pendulumRef}
                    className="flex flex-col items-center -mt-1 origin-top will-change-transform"
                >
                    {/* Lanyard Strap with Name Printed Vertically */}
                    <div
                        aria-hidden="true"
                        className="relative w-9 h-28 sm:h-[120px] rounded-b-sm overflow-hidden shadow-lg border-x border-accent-500/35 flex items-center justify-center"
                        style={{
                            background:
                                'repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 5px), linear-gradient(180deg, #881337 0%, #e11d48 52%, #b45309 100%)',
                        }}
                    >
                        <div className="absolute inset-y-0 left-[3px] w-px bg-white/20" />
                        <div className="absolute inset-y-0 right-[3px] w-px bg-white/20" />
                        <span
                            className="font-mono text-[8.5px] font-bold uppercase tracking-[0.22em] text-white/95 whitespace-nowrap"
                            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                        >
                            {profile.name}
                        </span>
                    </div>

                    {/* Metal Clip / Swivel Clasp */}
                    <div aria-hidden="true" className="relative z-10 flex flex-col items-center -mt-0.5">
                        {/* Crimped strap clamp */}
                        <div
                            className="w-10 h-3 rounded-sm shadow-md border border-zinc-400/60"
                            style={{
                                background:
                                    'linear-gradient(180deg, #e4e4e7 0%, #a1a1aa 45%, #52525b 100%)',
                            }}
                        />
                        {/* D-ring & swivel hook */}
                        <svg
                            width="26"
                            height="32"
                            viewBox="0 0 26 32"
                            fill="none"
                            className="-mt-0.5 drop-shadow-md"
                        >
                            <defs>
                                <linearGradient id="badgeMetalGrad" x1="0" y1="0" x2="26" y2="32" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stopColor="#f4f4f5" />
                                    <stop offset="42%" stopColor="#a1a1aa" />
                                    <stop offset="72%" stopColor="#e4e4e7" />
                                    <stop offset="100%" stopColor="#52525b" />
                                </linearGradient>
                            </defs>
                            <rect x="9" y="1" width="8" height="9" rx="2.5" stroke="url(#badgeMetalGrad)" strokeWidth="2.8" />
                            <rect x="10.5" y="9" width="5" height="6" rx="1.5" fill="url(#badgeMetalGrad)" />
                            <path
                                d="M13 14.5C9.5 14.5 7 17.4 7 21.5C7 26.2 9.7 29.5 13 29.5C16.3 29.5 19 26.2 19 21.5C19 18.6 17.6 16.3 15.6 15.2"
                                stroke="url(#badgeMetalGrad)"
                                strokeWidth="2.8"
                                strokeLinecap="round"
                            />
                            <line x1="13" y1="14.5" x2="17.8" y2="20" stroke="#71717a" strokeWidth="1.8" strokeLinecap="round" />
                        </svg>
                    </div>

                    {/* 3D Perspective Container */}
                    <div
                        className="-mt-3 relative"
                        style={{
                            width: `${CARD_WIDTH}px`,
                            height: `${CARD_HEIGHT}px`,
                            perspective: '1100px',
                        }}
                    >
                        <div
                            ref={cardRef}
                            role="button"
                            tabIndex={0}
                            aria-label={
                                isBackVisible
                                    ? 'Interactive 3D developer ID badge showing back with bio and links. Drag sideways to spin, tap or press Enter to flip to front.'
                                    : 'Interactive 3D developer ID badge showing front. Drag sideways to spin, tap or press Enter to flip to back.'
                            }
                            onPointerDown={handlePointerDown}
                            onPointerMove={handlePointerMove}
                            onPointerUp={(e) => finishPointer(e, false)}
                            onPointerCancel={(e) => finishPointer(e, true)}
                            onKeyDown={handleKeyDown}
                            className="relative w-full h-full cursor-grab active:cursor-grabbing touch-pan-y rounded-[22px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-main)] will-change-transform"
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            {/* FRONT FACE */}
                            <div
                                aria-hidden={isBackVisible}
                                className="absolute inset-0 rounded-[22px] overflow-hidden border shadow-premium flex flex-col justify-between"
                                style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-main)',
                                    backfaceVisibility: 'hidden',
                                    WebkitBackfaceVisibility: 'hidden',
                                    pointerEvents: isBackVisible ? 'none' : 'auto',
                                }}
                            >
                                {/* Specular glare overlay */}
                                <div
                                    ref={frontGlareRef}
                                    aria-hidden="true"
                                    className="absolute inset-0 pointer-events-none opacity-35"
                                    style={{
                                        background:
                                            'linear-gradient(112deg, transparent 28%, rgba(255,255,255,0.22) 48%, rgba(245,158,11,0.12) 56%, transparent 72%)',
                                    }}
                                />

                                {/* Top Header & Lanyard Slot */}
                                <div className="relative z-10 px-5 pt-3.5 pb-2 flex flex-col items-center">
                                    <div
                                        className="w-12 h-2.5 rounded-full border mb-4 shadow-inner"
                                        style={{
                                            backgroundColor: 'var(--bg-main)',
                                            borderColor: 'var(--border-main)',
                                        }}
                                    />
                                    <div className="w-full flex items-center justify-between text-[9px] font-mono font-bold uppercase tracking-[0.2em] mb-1.5" style={{ color: 'var(--text-muted)' }}>
                                        <span>ID • 001</span>
                                        <span className="inline-flex items-center gap-1 text-accent-600 dark:text-accent-400">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                            Active
                                        </span>
                                    </div>
                                    <div className="font-display font-black text-[31px] leading-none tracking-[0.06em] uppercase gradient-text">
                                        Developer
                                    </div>
                                </div>

                                {/* Photo & Identity */}
                                <div className="relative z-10 px-5 flex flex-col items-center text-center my-auto py-2">
                                    <div className="p-1 rounded-full bg-gradient-to-br from-primary-600 via-rose-500 to-accent-500 shadow-lg mb-4">
                                        <div
                                            className="w-[116px] h-[116px] rounded-full overflow-hidden border-2 flex items-end justify-center"
                                            style={{
                                                borderColor: 'var(--bg-surface)',
                                                background: 'radial-gradient(circle at 50% 35%, rgba(245,158,11,0.16), rgba(225,29,72,0.14) 65%, var(--bg-elevated) 100%)',
                                            }}
                                        >
                                            <img
                                                src="/images/profile-cutout.webp"
                                                alt={profile.name}
                                                draggable={false}
                                                referrerPolicy="no-referrer"
                                                className="w-full h-full object-cover object-top scale-105 pointer-events-none"
                                            />
                                        </div>
                                    </div>

                                    <h2
                                        className="font-display font-black text-[22px] leading-tight tracking-tight"
                                        style={{ color: 'var(--text-main)' }}
                                    >
                                        {profile.name}
                                    </h2>
                                    <p
                                        className="text-xs font-semibold tracking-wide mt-1"
                                        style={{ color: 'var(--text-muted)' }}
                                    >
                                        Web developer &amp; designer
                                    </p>
                                </div>

                                {/* Bottom PORTFOLIO Band */}
                                <div className="relative z-10 h-14 px-5 bg-gradient-to-r from-primary-600 via-rose-600 to-accent-600 flex items-center justify-between text-white">
                                    <span className="font-display font-black text-base tracking-[0.22em] uppercase">
                                        Portfolio
                                    </span>
                                    <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-white/90">
                                        KE • 2026
                                    </span>
                                </div>
                            </div>

                            {/* BACK FACE */}
                            <div
                                aria-hidden={!isBackVisible}
                                className="absolute inset-0 rounded-[22px] overflow-hidden border shadow-premium flex flex-col justify-between"
                                style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-main)',
                                    transform: 'rotateY(180deg)',
                                    backfaceVisibility: 'hidden',
                                    WebkitBackfaceVisibility: 'hidden',
                                    pointerEvents: isBackVisible ? 'auto' : 'none',
                                }}
                            >
                                {/* Specular glare overlay */}
                                <div
                                    ref={backGlareRef}
                                    aria-hidden="true"
                                    className="absolute inset-0 pointer-events-none opacity-30"
                                    style={{
                                        background:
                                            'linear-gradient(112deg, transparent 28%, rgba(255,255,255,0.2) 48%, rgba(225,29,72,0.12) 56%, transparent 72%)',
                                    }}
                                />

                                <div className="relative z-10 px-5 pt-3.5 pb-4 flex flex-col flex-1">
                                    {/* Punched Slot */}
                                    <div
                                        className="w-12 h-2.5 rounded-full border mb-4 mx-auto shadow-inner"
                                        style={{
                                            backgroundColor: 'var(--bg-main)',
                                            borderColor: 'var(--border-main)',
                                        }}
                                    />

                                    <div className="flex items-center justify-between mb-2">
                                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent-600 dark:text-accent-400">
                                            Profile Card
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-[10px] font-medium" style={{ color: 'var(--text-muted)' }}>
                                            <MapPin size={10} className="text-primary-500" />
                                            {profile.location}
                                        </span>
                                    </div>

                                    <p
                                        className="text-[11.5px] leading-relaxed mb-4"
                                        style={{ color: 'var(--text-muted)' }}
                                    >
                                        Full-stack web, mobile &amp; AI developer building dependable Laravel, React, Next.js, and Android products for businesses, NGOs, and institutions.
                                    </p>

                                    {/* Skills Pills */}
                                    <div className="mb-auto">
                                        <div
                                            className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] mb-2"
                                            style={{ color: 'var(--text-muted)' }}
                                        >
                                            Core Stack
                                        </div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {badgeSkills.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="px-2.5 py-1 rounded-full text-[10px] font-bold border"
                                                    style={{
                                                        backgroundColor: 'var(--bg-elevated)',
                                                        borderColor: 'var(--border-main)',
                                                        color: 'var(--text-main)',
                                                    }}
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Action Links */}
                                    <div className="grid grid-cols-2 gap-2 pt-4">
                                        <a
                                            href={profile.socials.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            tabIndex={isBackVisible ? 0 : -1}
                                            onClick={(e) => e.stopPropagation()}
                                            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-[11px] font-bold uppercase tracking-wider hover:border-accent-500 transition-colors"
                                            style={{
                                                backgroundColor: 'var(--bg-elevated)',
                                                borderColor: 'var(--border-main)',
                                                color: 'var(--text-main)',
                                            }}
                                        >
                                            <Github size={13} />
                                            GitHub
                                        </a>
                                        <Link
                                            to="/projects"
                                            tabIndex={isBackVisible ? 0 : -1}
                                            onClick={(e) => e.stopPropagation()}
                                            className="inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-primary-600 to-accent-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-sm hover:opacity-90 transition-opacity"
                                        >
                                            Projects
                                            <ArrowUpRight size={13} />
                                        </Link>
                                    </div>
                                </div>

                                {/* Bottom Band */}
                                <div className="relative z-10 h-10 px-5 bg-gradient-to-r from-primary-600 via-rose-600 to-accent-600 flex items-center justify-between text-white">
                                    <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em]">
                                        {profile.name}
                                    </span>
                                    <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-white/90">
                                        Tap to flip
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <p
                className="mt-5 font-mono text-[10px] font-bold uppercase tracking-[0.18em]"
                style={{ color: 'var(--text-muted)' }}
            >
                Drag to spin · Tap to flip
            </p>
        </div>
    );
};

export default IDBadge;
