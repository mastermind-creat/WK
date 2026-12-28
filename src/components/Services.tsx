import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Globe, Palette, Wrench, Zap, Smartphone, Search, FileText,
    GraduationCap, Monitor, Code, UserCheck, Server, X,
    MessageCircle, CheckCircle, ArrowRight, Sparkles, type LucideIcon
} from 'lucide-react';
import { services, type Service } from '../data/portfolio';
import { useCurrency } from '../context/CurrencyContext';
import { buildWhatsAppUrl } from '../utils/contact';

const ICON_MAP: Record<string, LucideIcon> = {
    globe: Globe,
    palette: Palette,
    tool: Wrench,
    zap: Zap,
    smartphone: Smartphone,
    search: Search,
    'file-invoice-dollar': FileText,
    'graduation-cap': GraduationCap,
    'laptop-code': Monitor,
    'project-diagram': Code,
    'user-tie': UserCheck,
    server: Server,
    'paint-brush': Palette
};

const Services = () => {
    const [activeCategory, setActiveCategory] = useState<'engineering' | 'local'>('engineering');
    const [selectedService, setSelectedService] = useState<Service | null>(null);
    const { formatPriceString } = useCurrency();

    const visibleServices = services.filter((s) => s.category === activeCategory);

    useEffect(() => {
        if (!selectedService) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelectedService(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [selectedService]);

    return (
        <section id="services" className="section-padding relative overflow-hidden" style={{ backgroundColor: 'var(--bg-main)' }}>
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
                        <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                            What I Offer
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-black mb-4 gradient-text">Services</h2>
                    <p className="max-w-xl mx-auto text-sm md:text-base" style={{ color: 'var(--text-muted)' }}>
                        Core engineering and design work for growing brands, plus practical local ICT support in Kenya.
                    </p>

                    {/* Category Split Toggle */}
                    <div
                        className="inline-flex p-1.5 rounded-2xl border mt-8 gap-1"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                        role="tablist"
                        aria-label="Service categories"
                    >
                        {[
                            { id: 'engineering' as const, label: 'Engineering & Design' },
                            { id: 'local' as const, label: 'Local ICT & eCitizen' },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={activeCategory === tab.id}
                                onClick={() => setActiveCategory(tab.id)}
                                className={`px-4 md:px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                                    activeCategory === tab.id
                                        ? 'bg-primary-600 text-white shadow'
                                        : 'hover:text-primary-500'
                                }`}
                                style={{ color: activeCategory === tab.id ? '#fff' : 'var(--text-muted)' }}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {visibleServices.map((service, idx) => {
                        const Icon = ICON_MAP[service.icon] || Globe;
                        return (
                            <motion.button
                                type="button"
                                key={service.title}
                                onClick={() => setSelectedService(service)}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className="group text-left p-6 md:p-7 rounded-3xl border hover:border-primary-500/50 transition-all shadow-sm hover:shadow-lg flex flex-col h-full"
                                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                            >
                                <div className="w-12 h-12 rounded-2xl bg-primary-600 flex items-center justify-center mb-5 text-white shadow-md">
                                    <Icon size={22} />
                                </div>

                                <h3 className="text-lg md:text-xl font-black mb-2 group-hover:text-primary-500 transition-colors" style={{ color: 'var(--text-main)' }}>
                                    {service.title}
                                </h3>

                                <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: 'var(--text-muted)' }}>
                                    {service.description}
                                </p>

                                <div className="flex flex-wrap gap-1.5 mb-5">
                                    {service.features.map((feature) => (
                                        <span
                                            key={feature}
                                            className="text-[11px] font-medium px-2.5 py-1 rounded-full"
                                            style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
                                        >
                                            {feature}
                                        </span>
                                    ))}
                                </div>

                                <div
                                    className="flex items-center justify-between pt-4 border-t"
                                    style={{ borderColor: 'var(--border-main)' }}
                                >
                                    <span className="text-sm font-black text-primary-500">
                                        {formatPriceString(service.price)}
                                    </span>
                                    <span className="text-xs font-bold inline-flex items-center gap-1" style={{ color: 'var(--text-main)' }}>
                                        Details <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                    </span>
                                </div>
                            </motion.button>
                        );
                    })}
                </div>
            </div>

            {/* Service Details Modal */}
            <AnimatePresence>
                {selectedService && (
                    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6">
                        <motion.div
                            className="absolute inset-0 bg-black/65 backdrop-blur-md"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedService(null)}
                        />

                        <motion.div
                            className="relative rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border p-6 sm:p-9"
                            style={{ backgroundColor: 'var(--bg-main)', borderColor: 'var(--border-main)' }}
                            initial={{ opacity: 0, scale: 0.94, y: 16 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.94, y: 16 }}
                        >
                            <button
                                type="button"
                                onClick={() => setSelectedService(null)}
                                aria-label="Close service details"
                                className="absolute top-5 right-5 w-10 h-10 rounded-full border flex items-center justify-center hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-colors"
                                style={{ borderColor: 'var(--border-main)', color: 'var(--text-main)' }}
                            >
                                <X size={18} />
                            </button>

                            <div className="flex items-start gap-4 mb-6 pr-10">
                                <div className="w-14 h-14 rounded-2xl bg-primary-600 flex items-center justify-center text-white shrink-0">
                                    {(() => {
                                        const ModalIcon = ICON_MAP[selectedService.icon] || Globe;
                                        return <ModalIcon size={26} />;
                                    })()}
                                </div>
                                <div>
                                    <h3 className="text-xl md:text-2xl font-black mb-1" style={{ color: 'var(--text-main)' }}>
                                        {selectedService.title}
                                    </h3>
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                                        {selectedService.description}
                                    </p>
                                </div>
                            </div>

                            <div className="mb-6 p-4 rounded-2xl border" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}>
                                <div className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                                    Starting From
                                </div>
                                <div className="text-2xl font-black text-primary-500">
                                    {formatPriceString(selectedService.price)}
                                </div>
                            </div>

                            <div className="mb-7 space-y-2.5">
                                <h4 className="text-sm font-black uppercase tracking-wider mb-3" style={{ color: 'var(--text-main)' }}>
                                    Breakdown
                                </h4>
                                {selectedService.detailedFeatures.map((feature) => (
                                    <div
                                        key={feature.name}
                                        className="flex items-center justify-between gap-3 p-3.5 rounded-xl border"
                                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                                    >
                                        <span className="flex items-center gap-2.5 text-sm font-medium" style={{ color: 'var(--text-main)' }}>
                                            <CheckCircle size={16} className="text-primary-500 shrink-0" />
                                            {feature.name}
                                        </span>
                                        <span className="text-xs font-bold text-primary-500 shrink-0">
                                            {formatPriceString(feature.price)}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <a
                                href={buildWhatsAppUrl(selectedService.whatsappMsg)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 w-full py-4 bg-primary-600 text-white font-bold text-xs uppercase tracking-wider rounded-2xl hover:bg-primary-700 transition-colors"
                            >
                                <MessageCircle size={18} />
                                Inquire on WhatsApp
                                <ArrowRight size={16} />
                            </a>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Services;
