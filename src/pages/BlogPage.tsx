import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowLeft, LayoutGrid, List, Calendar, Clock, ArrowRight, Bookmark, X, Check } from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { blogPosts, profile, type BlogPost } from '../data/portfolio';
import { estimateReadTime } from '../utils/contact';

const BlogPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [filter, setFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [selectedPost, setSelectedPost] = useState<BlogPost | null>(() => {
        const slug = searchParams.get('post');
        return slug ? blogPosts.find((p) => p.slug === slug) || null : null;
    });
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const categories = [
        { id: 'all', label: 'All Articles' },
        { id: 'webdev', label: 'Engineering' },
        { id: 'design', label: 'Design' },
        { id: 'tutorial', label: 'Tutorials' },
    ];

    useEffect(() => {
        if (selectedPost) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedPost]);

    const openPost = (post: BlogPost) => {
        setSelectedPost(post);
        setSearchParams({ post: post.slug }, { replace: true });
    };

    const closePost = () => {
        setSelectedPost(null);
        const next = new URLSearchParams(searchParams);
        next.delete('post');
        setSearchParams(next, { replace: true });
    };

    useEffect(() => {
        if (!selectedPost) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setSelectedPost(null);
                setSearchParams((prev) => {
                    const next = new URLSearchParams(prev);
                    next.delete('post');
                    return next;
                }, { replace: true });
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [selectedPost, setSearchParams]);

    const filteredPosts = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return blogPosts.filter((post) => {
            const matchesFilter = filter === 'all' || post.category === filter;
            const matchesSearch =
                !q ||
                post.title.toLowerCase().includes(q) ||
                post.excerpt.toLowerCase().includes(q);
            return matchesFilter && matchesSearch;
        });
    }, [filter, searchQuery]);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = email.trim().toLowerCase();
        if (!trimmed) return;
        try {
            const list: string[] = JSON.parse(localStorage.getItem('wk_newsletter_subscribers') || '[]');
            if (!list.includes(trimmed)) {
                list.push(trimmed);
                localStorage.setItem('wk_newsletter_subscribers', JSON.stringify(list));
            }
        } catch {
            // ignore storage errors
        }
        setEmail('');
        setSubscribed(true);
    };

    return (
        <div className="min-h-screen pt-28 md:pt-36 pb-20 relative" style={{ backgroundColor: 'var(--bg-main)' }}>
            <Helmet>
                <title>Blog & Tutorials | Wambia Kennedy</title>
                <meta name="description" content="Articles on modern web design, color theory, and scalable Node.js APIs by Wambia Kennedy." />
            </Helmet>

            <div className="container-custom relative z-10">
                <motion.div className="text-center mb-12 md:mb-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <Link to="/" className="inline-flex items-center gap-2 text-primary-500 font-bold text-xs uppercase tracking-widest mb-6 hover:text-primary-400 transition-colors">
                        <ArrowLeft size={15} /> Back Home
                    </Link>
                    <h1 className="text-4xl md:text-6xl font-black mb-4 gradient-text">Articles & Tutorials</h1>
                    <p className="max-w-xl mx-auto text-sm md:text-base" style={{ color: 'var(--text-muted)' }}>
                        Notes on full-stack engineering, UI/UX decisions, and practical lessons from real projects.
                    </p>
                </motion.div>

                {/* Controls */}
                <div className="mb-12 space-y-5">
                    <div className="flex flex-wrap justify-center gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setFilter(cat.id)}
                                className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider border transition-colors ${
                                    filter === cat.id
                                        ? 'bg-primary-600 border-primary-600 text-white'
                                        : 'hover:border-primary-500/40'
                                }`}
                                style={
                                    filter === cat.id
                                        ? undefined
                                        : { backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)', color: 'var(--text-muted)' }
                                }
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-500" size={18} />
                            <input
                                type="text"
                                placeholder="Search articles..."
                                aria-label="Search articles"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full border py-3.5 pl-12 pr-4 rounded-2xl text-sm focus:outline-none focus:border-primary-500"
                                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)', color: 'var(--text-main)' }}
                            />
                        </div>

                        <div className="flex p-1 rounded-2xl border self-center sm:self-auto" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}>
                            <button
                                type="button"
                                onClick={() => setViewMode('grid')}
                                aria-label="Grid view"
                                className={`p-2.5 rounded-xl transition-colors ${viewMode === 'grid' ? 'bg-primary-600 text-white' : ''}`}
                                style={viewMode === 'grid' ? undefined : { color: 'var(--text-muted)' }}
                            >
                                <LayoutGrid size={18} />
                            </button>
                            <button
                                type="button"
                                onClick={() => setViewMode('list')}
                                aria-label="List view"
                                className={`p-2.5 rounded-xl transition-colors ${viewMode === 'list' ? 'bg-primary-600 text-white' : ''}`}
                                style={viewMode === 'list' ? undefined : { color: 'var(--text-muted)' }}
                            >
                                <List size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Posts */}
                <div className={viewMode === 'grid' ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6" : "flex flex-col gap-6 max-w-4xl mx-auto"}>
                    {filteredPosts.map((post) => {
                        const isGrid = viewMode === 'grid';
                        return (
                            <article
                                key={post.slug}
                                onClick={() => openPost(post)}
                                className={`group cursor-pointer overflow-hidden border shadow-sm hover:shadow-xl hover:border-primary-500/40 transition-all ${
                                    isGrid ? 'rounded-3xl flex flex-col h-full' : 'rounded-3xl flex flex-col md:flex-row'
                                }`}
                                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                            >
                                <div className={`relative overflow-hidden ${isGrid ? 'h-52 w-full' : 'h-52 md:h-auto md:w-80 shrink-0'}`}>
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <span className="absolute top-3 left-3 bg-primary-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                        {post.category}
                                    </span>
                                </div>

                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex items-center gap-4 text-[11px] font-medium mb-3" style={{ color: 'var(--text-muted)' }}>
                                        <span className="inline-flex items-center gap-1.5">
                                            <Calendar size={12} className="text-primary-500" />
                                            {post.date}
                                        </span>
                                        <span className="inline-flex items-center gap-1.5">
                                            <Clock size={12} className="text-primary-500" />
                                            {estimateReadTime(post.content)}
                                        </span>
                                    </div>

                                    <h2 className="text-xl font-black mb-2 group-hover:text-primary-500 transition-colors" style={{ color: 'var(--text-main)' }}>
                                        {post.title}
                                    </h2>
                                    <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: 'var(--text-muted)' }}>
                                        {post.excerpt}
                                    </p>

                                    <div className="pt-4 border-t flex items-center justify-between" style={{ borderColor: 'var(--border-main)' }}>
                                        <div className="flex items-center gap-2">
                                            <img src={profile.avatar} alt={profile.name} className="w-7 h-7 rounded-full object-cover object-top" />
                                            <span className="text-xs font-bold" style={{ color: 'var(--text-main)' }}>{profile.name}</span>
                                        </div>
                                        <span className="inline-flex items-center gap-1 text-xs font-bold text-primary-500">
                                            Read <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                        </span>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {filteredPosts.length === 0 && (
                    <div className="py-20 text-center">
                        <h3 className="text-xl font-black mb-1" style={{ color: 'var(--text-main)' }}>No articles found</h3>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Try a different search keyword or category.</p>
                    </div>
                )}

                {/* Article Modal */}
                <AnimatePresence>
                    {selectedPost && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-md"
                            onClick={closePost}
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 30, scale: 0.96 }}
                                className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl relative custom-scrollbar border"
                                style={{ backgroundColor: 'var(--bg-main)', borderColor: 'var(--border-main)' }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    type="button"
                                    onClick={closePost}
                                    aria-label="Close article"
                                    className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/50 hover:bg-primary-600 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors"
                                >
                                    <X size={20} />
                                </button>

                                <div className="relative h-60 md:h-72 w-full">
                                    <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                                    <div className="absolute bottom-0 left-0 p-6 md:p-10">
                                        <span className="bg-primary-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                            {selectedPost.category}
                                        </span>
                                        <h2 className="text-2xl md:text-4xl font-black text-white mt-3">{selectedPost.title}</h2>
                                    </div>
                                </div>

                                <div className="p-6 md:p-10">
                                    <div className="flex flex-wrap items-center gap-5 pb-6 mb-6 border-b text-xs" style={{ borderColor: 'var(--border-main)', color: 'var(--text-muted)' }}>
                                        <span className="inline-flex items-center gap-2 font-bold" style={{ color: 'var(--text-main)' }}>
                                            <img src={profile.avatar} alt={profile.name} className="w-7 h-7 rounded-full object-cover object-top" />
                                            {profile.name}
                                        </span>
                                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-primary-500" /> {selectedPost.date}</span>
                                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-primary-500" /> {estimateReadTime(selectedPost.content)}</span>
                                    </div>

                                    <div
                                        className="prose max-w-none leading-relaxed text-sm md:text-base"
                                        style={{ color: 'var(--text-main)' }}
                                        dangerouslySetInnerHTML={{ __html: selectedPost.content }}
                                    />

                                    <div className="mt-10 pt-6 border-t flex justify-end" style={{ borderColor: 'var(--border-main)' }}>
                                        <button
                                            type="button"
                                            onClick={closePost}
                                            className="px-6 py-3 bg-primary-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-primary-700"
                                        >
                                            Close Article
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Newsletter */}
                <div
                    className="mt-20 text-center p-10 md:p-16 rounded-3xl border"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                >
                    <Bookmark size={36} className="mx-auto mb-4 text-primary-500" />
                    <h3 className="text-2xl md:text-4xl font-black mb-3" style={{ color: 'var(--text-main)' }}>
                        Subscribe for New Articles
                    </h3>
                    <p className="mb-8 max-w-md mx-auto text-sm" style={{ color: 'var(--text-muted)' }}>
                        Receive occasional notes when new tutorials and case studies are published.
                    </p>

                    <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setSubscribed(false);
                            }}
                            aria-label="Email address"
                            placeholder="you@example.com"
                            className="flex-1 px-4 py-3 rounded-xl border focus:outline-none focus:border-primary-500 text-sm"
                            style={{ backgroundColor: 'var(--bg-main)', borderColor: 'var(--border-main)', color: 'var(--text-main)' }}
                        />
                        <button
                            type="submit"
                            className="px-6 py-3 bg-primary-600 text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-primary-700 transition-colors"
                        >
                            Subscribe
                        </button>
                    </form>
                    {subscribed && (
                        <p className="mt-3 text-xs font-medium text-emerald-500 inline-flex items-center gap-1.5">
                            <Check size={14} /> Saved! You're on the list in this browser.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BlogPage;
