import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import About from '../components/About';

const Skills = lazy(() => import('../components/Skills'));
const Services = lazy(() => import('../components/Services'));
const HowIWork = lazy(() => import('../components/HowIWork'));
const Projects = lazy(() => import('../components/Projects'));
const Gallery = lazy(() => import('../components/Gallery'));
const Pricing = lazy(() => import('../components/Pricing'));
const Blog = lazy(() => import('../components/Blog'));
const ActivityFeeds = lazy(() => import('../components/ActivityFeeds'));
const Contact = lazy(() => import('../components/Contact'));

interface DeferredSectionProps {
    id?: string;
    children: ReactNode;
    minHeight?: string;
}

const DeferredSection = ({ id, children, minHeight = '240px' }: DeferredSectionProps) => {
    const { hash } = useLocation();
    const shouldMountImmediately = Boolean(id && hash === `#${id}`);
    const [visible, setVisible] = useState(
        () => shouldMountImmediately || (typeof IntersectionObserver === 'undefined')
    );
    const ref = useRef<HTMLDivElement>(null);

    const show = visible || shouldMountImmediately;

    useEffect(() => {
        if (show) return;
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((e) => e.isIntersecting)) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '500px 0px' }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [show]);

    return (
        <div id={id} ref={ref} style={show ? undefined : { minHeight }}>
            {show ? (
                <Suspense fallback={<div style={{ minHeight }} />}>
                    {children}
                </Suspense>
            ) : null}
        </div>
    );
};

const Home = () => {
    return (
        <>
            <Hero />
            <About />

            <DeferredSection id="skills">
                <Skills />
            </DeferredSection>
            <DeferredSection id="services">
                <Services />
            </DeferredSection>
            <DeferredSection id="how-i-work">
                <HowIWork />
            </DeferredSection>
            <DeferredSection id="projects">
                <Projects />
            </DeferredSection>
            <DeferredSection id="gallery">
                <Gallery />
            </DeferredSection>
            <DeferredSection id="pricing">
                <Pricing />
            </DeferredSection>
            <DeferredSection id="blog">
                <Blog />
            </DeferredSection>
            <DeferredSection id="activity">
                <ActivityFeeds />
            </DeferredSection>
            <DeferredSection id="contact">
                <Contact />
            </DeferredSection>
        </>
    );
};

export default Home;
