import { Link } from 'react-router-dom';
import { ArrowLeft, FolderOpen } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const NotFoundPage = () => {
    return (
        <section
            className="min-h-[80vh] flex items-center justify-center px-6 py-24 text-center"
            style={{ backgroundColor: 'var(--bg-main)' }}
        >
            <Helmet>
                <title>Page Not Found | Wambia Kennedy</title>
            </Helmet>

            <div className="max-w-lg space-y-6">
                <div className="text-7xl md:text-9xl font-black gradient-text leading-none">404</div>
                <h1 className="text-2xl md:text-4xl font-black" style={{ color: 'var(--text-main)' }}>
                    Page not found
                </h1>
                <p className="text-sm md:text-base" style={{ color: 'var(--text-muted)' }}>
                    The link you followed may be outdated or moved. Use the buttons below to jump back to the portfolio.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-primary-700 transition-colors"
                    >
                        <ArrowLeft size={15} /> Back Home
                    </Link>
                    <Link
                        to="/projects"
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border text-xs font-bold uppercase tracking-wider hover:border-primary-500 transition-colors"
                        style={{ borderColor: 'var(--border-main)', color: 'var(--text-main)', backgroundColor: 'var(--bg-surface)' }}
                    >
                        <FolderOpen size={15} /> View Projects
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default NotFoundPage;
