import { useEffect, useRef } from 'react';

const GLYPHS = '01<>{}[]/*+=;:$';

const MatrixHaloCanvas = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const mediaQuery =
            typeof window.matchMedia === 'function'
                ? window.matchMedia('(prefers-reduced-motion: reduce)')
                : null;

        let reducedMotion = Boolean(mediaQuery?.matches);
        let width = 0;
        let height = 0;
        let fontSize = 11;
        let columns = 0;
        let drops: number[] = [];
        let speeds: number[] = [];
        let isCyan: boolean[] = [];
        let rafId = 0;
        let lastTime = 0;

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = Math.max(1, Math.round(rect.width));
            height = Math.max(1, Math.round(rect.height));
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            fontSize = width < 260 ? 10 : 11;
            columns = Math.max(8, Math.floor(width / fontSize));
            drops = Array.from({ length: columns }, () => Math.random() * (height / fontSize));
            speeds = Array.from({ length: columns }, () => 0.35 + Math.random() * 0.55);
            isCyan = Array.from({ length: columns }, () => Math.random() < 0.2);
        };

        const isDark = () => document.documentElement.classList.contains('dark');

        const drawFrame = (step: boolean) => {
            const dark = isDark();

            // Soft trail fade without leaving opaque dark slabs in light mode
            ctx.globalCompositeOperation = 'destination-out';
            ctx.fillStyle = dark ? 'rgba(0, 0, 0, 0.14)' : 'rgba(0, 0, 0, 0.22)';
            ctx.fillRect(0, 0, width, height);
            ctx.globalCompositeOperation = 'source-over';

            ctx.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
            ctx.textAlign = 'center';

            for (let i = 0; i < columns; i++) {
                const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
                const x = i * fontSize + fontSize * 0.5;
                const y = drops[i] * fontSize;

                // Subtle on-brand coral/amber with occasional cyan accent to tie into the glowing card
                const bright = Math.random() > 0.88;
                if (isCyan[i]) {
                    ctx.fillStyle = dark
                        ? bright
                            ? 'rgba(103, 232, 249, 0.85)'
                            : 'rgba(34, 211, 238, 0.45)'
                        : bright
                          ? 'rgba(8, 145, 178, 0.65)'
                          : 'rgba(14, 116, 144, 0.32)';
                } else {
                    ctx.fillStyle = dark
                        ? bright
                            ? 'rgba(255, 190, 120, 0.92)'
                            : 'rgba(255, 110, 58, 0.52)'
                        : bright
                          ? 'rgba(225, 68, 30, 0.72)'
                          : 'rgba(234, 88, 12, 0.36)';
                }

                ctx.fillText(char, x, y);

                if (step) {
                    if (y > height + fontSize && Math.random() > 0.94) {
                        drops[i] = -Math.random() * 6;
                    } else {
                        drops[i] += speeds[i];
                    }
                }
            }
        };

        const renderStatic = () => {
            ctx.clearRect(0, 0, width, height);
            for (let i = 0; i < 14; i++) {
                drawFrame(true);
            }
        };

        const tick = (now: number) => {
            if (reducedMotion) return;
            // Pace gently (~18fps) for a calm, sleek atmospheric rain and great phone battery life
            if (now - lastTime >= 56) {
                lastTime = now;
                drawFrame(true);
            }
            rafId = requestAnimationFrame(tick);
        };

        const onMotionChange = () => {
            reducedMotion = Boolean(mediaQuery?.matches);
            cancelAnimationFrame(rafId);
            if (reducedMotion) {
                renderStatic();
            } else {
                lastTime = 0;
                rafId = requestAnimationFrame(tick);
            }
        };

        resize();
        renderStatic();

        if (!reducedMotion) {
            rafId = requestAnimationFrame(tick);
        }

        const resizeObserver =
            typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
        resizeObserver?.observe(canvas);

        if (mediaQuery) {
            if (typeof mediaQuery.addEventListener === 'function') {
                mediaQuery.addEventListener('change', onMotionChange);
            } else {
                mediaQuery.addListener(onMotionChange);
            }
        }

        return () => {
            cancelAnimationFrame(rafId);
            resizeObserver?.disconnect();
            if (mediaQuery) {
                if (typeof mediaQuery.removeEventListener === 'function') {
                    mediaQuery.removeEventListener('change', onMotionChange);
                } else {
                    mediaQuery.removeListener(onMotionChange);
                }
            }
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="w-full h-full pointer-events-none opacity-85 dark:opacity-90"
            style={{
                maskImage:
                    'radial-gradient(circle, rgba(0,0,0,1) 48%, rgba(0,0,0,0.45) 78%, rgba(0,0,0,0) 100%)',
                WebkitMaskImage:
                    'radial-gradient(circle, rgba(0,0,0,1) 48%, rgba(0,0,0,0.45) 78%, rgba(0,0,0,0) 100%)',
            }}
        />
    );
};

export default MatrixHaloCanvas;
