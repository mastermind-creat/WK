import { motion, AnimatePresence } from 'framer-motion';
import {
    Palette, Cake, Laptop, Trophy, Briefcase, Search,
    MessageCircle, ArrowLeft, LayoutGrid, List, Maximize2,
    Share2, X, Link as LinkIcon, Info, Check, type LucideIcon
} from 'lucide-react';
import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { galleryItems, type GalleryItem } from '../data/portfolio';
import { buildWhatsAppUrl } from '../utils/contact';

const ICON_MAP: Record<string, LucideIcon> = {
    palette: Palette,
    cake: Cake,
    'laptop-code': Laptop,
    trophy: Trophy,
    briefcase: Briefcase
};

const GalleryPage = () => {
    const [filter, setFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState<'masonry' | 'list'>('masonry');
    const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!selectedItem) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelectedItem(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [selectedItem]);

    const categories = [
        { id: 'all', label: 'All Work', icon: Palette },
        { id: 'logo', label: 'Logos', icon: Briefcase },
        { id: 'poster', label: 'Posters', icon: Trophy },
        { id: 'ui', label: 'UI Design', icon: Laptop },
        { id: 'art', label: 'Artwork', icon: Palette },
        { id: 'card', label: 'Cards', icon: Cake },
    ];

    const filteredItems = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return galleryItems.filter((item) => {
            const matchesFilter = filter === 'all' || item.category === filter;
            const matchesSearch = !q || item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
            return matchesFilter && matchesSearch;
        });
    }, [filter, searchQuery]);

    const handleCopyLink = async (title: string) => {
        const url = `${window.location.origin}${window.location.pathname}?item=${encodeURIComponent(title)}`;
        try {
            await navigator.clipboard.writeText(url);
        } catch {
            // clipboard may be blocked
        }
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen pt-28 md:pt-36 pb-20 relative" style={{ backgroundColor: 'var(--bg-main)' }}>
            <Helmet>
                <title>Design Gallery | Wambia Kennedy</title>
                <meta name="description" content="Explore logos, posters, cards, UI concepts, and branding artwork designed by Wambia Kennedy." />
            </Helmet>

            <div className="container-custom relative z-10">
                <motion.div className="text-center mb-12 md:mb-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <Link to="/" className="inline-flex items-center gap-2 text-primary-500 font-bold text-xs uppercase tracking-widest mb-6 hover:text-primary-400 transition-colors">
                        <ArrowLeft size={15} /> Back Home
                    </Link>
                    <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">
                        Design <span className="gradient-text">Gallery</span>
                    </h1>
                    <p className="max-w-xl mx-auto text-sm md:text-base" style={{ color: 'var(--text-muted)' }}>
                        A curated archive of brand identities, posters, stationery, and digital artwork.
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
                                className={`px-4 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider flex items-center gap-2 border transition-colors ${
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
                                <cat.icon size={13} />
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                        <div className="relative flex-1">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-500" size={18} />
                            <input
                                type="text"
                                placeholder="Search designs..."
                                aria-label="Search designs"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full border py-3.5 pl-12 pr-4 rounded-2xl text-sm focus:outline-none focus:border-primary-500"
                                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)', color: 'var(--text-main)' }}
                            />
                        </div>

                        <div className="flex p-1 rounded-2xl border self-center sm:self-auto" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}>
                            <button
                                type="button"
                                onClick={() => setViewMode('masonry')}
                                aria-label="Grid view"
                                className={`p-2.5 rounded-xl transition-colors ${viewMode === 'masonry' ? 'bg-primary-600 text-white' : ''}`}
                                style={viewMode === 'masonry' ? undefined : { color: 'var(--text-muted)' }}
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

                {/* Items */}
                <div className={viewMode === 'masonry' ? "columns-1 sm:columns-2 lg:columns-4 gap-4 space-y-4" : "flex flex-col gap-5 max-w-4xl mx-auto"}>
                    {filteredItems.map((item, idx) => (
                        <GalleryCard
                            key={item.title}
                            item={item}
                            index={idx}
                            mode={viewMode}
                            onZoom={() => setSelectedItem(item)}
                            onShare={() => handleCopyLink(item.title)}
                        />
                    ))}
                </div>

                {filteredItems.length === 0 && (
                    <div className="py-24 text-center">
                        <Info size={40} className="mx-auto mb-4 text-primary-500/60" />
                        <h3 className="text-xl font-black mb-1" style={{ color: 'var(--text-main)' }}>No matching designs</h3>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Try another category or keyword.</p>
                    </div>
                )}

                {/* Lightbox Modal */}
                <AnimatePresence>
                    {selectedItem && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-8 backdrop-blur-xl bg-black/90"
                            onClick={() => setSelectedItem(null)}
                        >
                            <motion.div
                                initial={{ scale: 0.94, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.94, opacity: 0 }}
                                className="relative max-w-5xl w-full flex flex-col items-center gap-4"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    type="button"
                                    onClick={() => setSelectedItem(null)}
                                    aria-label="Close lightbox"
                                    className="absolute -top-2 right-0 w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-primary-600 transition-colors z-10"
                                >
                                    <X size={20} />
                                </button>

                                <img
                                    src={selectedItem.image}
                                    alt={selectedItem.title}
                                    className="max-h-[68vh] w-auto object-contain rounded-2xl border border-white/10"
                                />

                                <div className="text-center max-w-xl px-4">
                                    <h2 className="text-2xl font-black text-white mb-1">{selectedItem.title}</h2>
                                    <p className="text-white/70 text-sm mb-4">{selectedItem.description}</p>
                                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                                        <button
                                            type="button"
                                            onClick={() => handleCopyLink(selectedItem.title)}
                                            className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold uppercase tracking-wider text-white inline-flex items-center gap-2"
                                        >
                                            {copied ? <Check size={14} className="text-emerald-400" /> : <LinkIcon size={14} />}
                                            {copied ? 'Link Copied' : 'Copy Link'}
                                        </button>
                                        <a
                                            href={buildWhatsAppUrl(`Hi Wambia! I saw "${selectedItem.title}" in your design gallery and would like to inquire about similar work.`)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-xs font-bold uppercase tracking-wider text-white inline-flex items-center gap-2"
                                        >
                                            Inquire <MessageCircle size={14} />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <AnimatePresence>
                    {copied && !selectedItem && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[120] px-5 py-3 rounded-full bg-zinc-900 border border-emerald-500/50 text-white text-xs font-bold inline-flex items-center gap-2 shadow-xl"
                        >
                            <Check size={14} className="text-emerald-400" />
                            Link copied to clipboard
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

const GalleryCard = ({
    item,
    index,
    mode,
    onZoom,
    onShare,
}: {
    item: GalleryItem;
    index: number;
    mode: 'masonry' | 'list';
    onZoom: () => void;
    onShare: () => void;
}) => {
    const isMasonry = mode === 'masonry';
    const IconComponent = ICON_MAP[item.icon] || Palette;

    return (
        <article
            className={`group relative overflow-hidden border break-inside-avoid transition-colors hover:border-primary-500/40 ${
                isMasonry ? 'rounded-2xl' : 'rounded-3xl flex flex-col md:flex-row'
            }`}
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
        >
            <div className={`relative overflow-hidden ${isMasonry ? 'w-full' : 'md:w-72 shrink-0 h-56 md:h-auto'}`}>
                <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2.5">
                    <button
                        type="button"
                        onClick={onZoom}
                        aria-label={`View ${item.title} full size`}
                        className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-primary-600 transition-colors"
                    >
                        <Maximize2 size={18} />
                    </button>
                    <button
                        type="button"
                        onClick={onShare}
                        aria-label={`Share ${item.title}`}
                        className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-primary-600 transition-colors"
                    >
                        <Share2 size={18} />
                    </button>
                </div>
            </div>

            <div className="p-5 flex flex-col justify-center flex-1">
                <div className="flex items-center gap-2 mb-2">
                    <IconComponent size={14} className="text-primary-500" />
                    <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                        {item.category} · {String(index + 1).padStart(2, '0')}
                    </span>
                </div>
                <h3 className="text-base font-black mb-1" style={{ color: 'var(--text-main)' }}>{item.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{item.description}</p>
            </div>
        </article>
    );
};

export default GalleryPage;
