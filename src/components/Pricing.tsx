import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Shield, Star, Zap, Cpu, ArrowRight, Calculator, MessageCircle } from 'lucide-react';
import { pricing, type PricingTier } from '../data/portfolio';
import { useCurrency } from '../context/CurrencyContext';
import { buildWhatsAppUrl } from '../utils/contact';

const PROJECT_TYPES = [
    { id: 'landing', label: 'Landing / Portfolio Site', baseKes: 15000, weeks: '1–2 weeks' },
    { id: 'business', label: 'Business / Multi-Page Site', baseKes: 30000, weeks: '2–3 weeks' },
    { id: 'ecommerce', label: 'E-Commerce Store', baseKes: 60000, weeks: '3–5 weeks' },
    { id: 'custom', label: 'Custom Web App / Portal', baseKes: 95000, weeks: '5–8 weeks' },
    { id: 'branding', label: 'Logo & Brand Identity', baseKes: 8000, weeks: '3–5 days' },
] as const;

const ADDONS = [
    { id: 'mpesa', label: 'M-Pesa STK Push', costKes: 15000 },
    { id: 'cms', label: 'Admin Dashboard / CMS', costKes: 15000 },
    { id: 'seo', label: 'SEO & Analytics Setup', costKes: 6000 },
    { id: 'hosting', label: 'Domain & Cloud Deployment', costKes: 4500 },
    { id: 'branding', label: 'Logo & Color Palette', costKes: 6000 },
    { id: 'training', label: 'Team Handover Training', costKes: 5000 },
] as const;

const TIMELINES = [
    { id: 'standard', label: 'Standard Timeline', multiplier: 1, note: 'Balanced pacing' },
    { id: 'priority', label: 'Priority Delivery', multiplier: 1.25, note: '+25% rush fee' },
] as const;

function prefillAndScrollToContact(subject: string, message: string) {
    window.dispatchEvent(new CustomEvent('prefillContact', { detail: { subject, message } }));
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

const PricingCard = ({
    tier,
    idx,
    Icon,
    formattedPrice,
    onSelect,
}: {
    tier: PricingTier;
    idx: number;
    Icon: typeof Cpu;
    formattedPrice: string;
    onSelect: () => void;
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className={`relative p-6 md:p-8 rounded-3xl border flex flex-col h-full transition-all ${
                tier.popular
                    ? 'border-accent-500/70 shadow-[0_24px_48px_-12px_rgba(225,29,72,0.2),0_12px_30px_-10px_rgba(245,158,11,0.18)] lg:-translate-y-2'
                    : 'hover:border-primary-500/40'
            }`}
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: tier.popular ? undefined : 'var(--border-main)' }}
        >
            {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-600 to-accent-500 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full shadow">
                    Most Popular
                </div>
            )}

            <div className="mb-6">
                <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${
                        tier.popular ? 'bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-md' : 'bg-primary-600/10 text-primary-500'
                    }`}
                >
                    <Icon size={22} />
                </div>
                <h3 className="text-xl font-black tracking-tight" style={{ color: 'var(--text-main)' }}>
                    {tier.plan}
                </h3>
                <div className="mt-2 text-2xl md:text-3xl font-black text-primary-500">
                    {formattedPrice}
                </div>
            </div>

            <p className="text-sm leading-relaxed mb-6 min-h-[40px]" style={{ color: 'var(--text-muted)' }}>
                {tier.description}
            </p>

            <div className="space-y-3 mb-8 flex-grow">
                {tier.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5">
                        <div className="mt-0.5 w-4 h-4 rounded-full bg-primary-600/15 flex items-center justify-center text-primary-500 shrink-0">
                            <Check size={11} strokeWidth={3} />
                        </div>
                        <span className="text-sm" style={{ color: 'var(--text-main)' }}>
                            {feature}
                        </span>
                    </div>
                ))}
            </div>

            <button
                type="button"
                onClick={onSelect}
                className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors ${
                    tier.popular
                        ? 'bg-primary-600 text-white hover:bg-primary-700'
                        : 'border hover:border-primary-500 hover:text-primary-500'
                }`}
                style={
                    tier.popular
                        ? undefined
                        : { borderColor: 'var(--border-main)', color: 'var(--text-main)', backgroundColor: 'var(--bg-main)' }
                }
            >
                Choose {tier.plan}
                <ArrowRight size={15} />
            </button>
        </motion.div>
    );
};

const Pricing = () => {
    const icons = [Cpu, Star, Zap, Shield];
    const { currency, setCurrency, formatFromKes } = useCurrency();

    // Interactive Quote Estimator state
    const [projectType, setProjectType] = useState<string>('business');
    const [selectedAddons, setSelectedAddons] = useState<string[]>(['seo']);
    const [timeline, setTimeline] = useState<'standard' | 'priority'>('standard');

    const toggleAddon = (id: string) => {
        setSelectedAddons((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const estimate = useMemo(() => {
        const typeObj = PROJECT_TYPES.find((p) => p.id === projectType) || PROJECT_TYPES[0];
        const addonsCost = selectedAddons.reduce((sum, id) => {
            const addon = ADDONS.find((a) => a.id === id);
            return sum + (addon ? addon.costKes : 0);
        }, 0);
        const timelineObj = TIMELINES.find((t) => t.id === timeline) || TIMELINES[0];
        const totalKes = Math.round((typeObj.baseKes + addonsCost) * timelineObj.multiplier);
        const depositKes = Math.round(totalKes * 0.4);
        const addonLabels = selectedAddons
            .map((id) => ADDONS.find((a) => a.id === id)?.label)
            .filter(Boolean) as string[];

        return {
            typeObj,
            timelineObj,
            totalKes,
            depositKes,
            addonLabels,
        };
    }, [projectType, selectedAddons, timeline]);

    const estimateSummary = `Project Quote Request:\n- Type: ${estimate.typeObj.label}\n- Add-ons: ${
        estimate.addonLabels.length ? estimate.addonLabels.join(', ') : 'None'
    }\n- Timeline: ${estimate.timelineObj.label} (${estimate.typeObj.weeks})\n- Estimated Total: ${formatFromKes(estimate.totalKes)} (${currency})`;

    return (
        <section id="pricing" className="section-padding relative overflow-hidden" style={{ backgroundColor: 'var(--bg-main)' }}>
            <div className="container-custom relative z-10">
                {/* Header */}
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
                        <Zap className="w-3.5 h-3.5 text-primary-500" />
                        <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                            Transparent Pricing
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black mb-4" style={{ color: 'var(--text-main)' }}>
                        Packages & <span className="gradient-text">Estimates</span>
                    </h2>
                    <p className="max-w-xl mx-auto text-sm md:text-base mb-6" style={{ color: 'var(--text-muted)' }}>
                        Clear starting rates for websites, e-commerce stores, and custom systems — switch currency anytime.
                    </p>

                    {/* Currency Switch */}
                    <div
                        className="inline-flex p-1 rounded-full border gap-1"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                        role="group"
                        aria-label="Currency toggle"
                    >
                        {(['KES', 'USD'] as const).map((code) => (
                            <button
                                key={code}
                                type="button"
                                onClick={() => setCurrency(code)}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                                    currency === code ? 'bg-primary-600 text-white' : 'hover:text-primary-500'
                                }`}
                                style={{ color: currency === code ? '#fff' : 'var(--text-muted)' }}
                            >
                                {code === 'KES' ? 'KES (Ksh)' : 'USD ($)'}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Pricing Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
                    {pricing.map((tier, idx) => (
                        <PricingCard
                            key={tier.plan}
                            tier={tier}
                            idx={idx}
                            Icon={icons[idx] || Star}
                            formattedPrice={formatFromKes(tier.basePriceKes, true)}
                            onSelect={() =>
                                prefillAndScrollToContact(
                                    `${tier.plan} Package Inquiry`,
                                    `Hi Wambia, I'm interested in the ${tier.plan} package (${formatFromKes(tier.basePriceKes, true)}). Here is a quick overview of my project:`
                                )
                            }
                        />
                    ))}
                </div>

                {/* Interactive Quote Estimator */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="rounded-3xl border p-6 md:p-10 shadow-xl"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b" style={{ borderColor: 'var(--border-main)' }}>
                        <div>
                            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary-500 mb-2">
                                <Calculator size={15} /> Interactive Quote Estimator
                            </div>
                            <h3 className="text-2xl md:text-3xl font-black" style={{ color: 'var(--text-main)' }}>
                                Estimate Your Project Budget
                            </h3>
                        </div>
                        <p className="text-xs max-w-xs" style={{ color: 'var(--text-muted)' }}>
                            Approximate figures only. Final pricing depends on exact scope and integrations.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-8 space-y-6">
                            {/* Project Type */}
                            <div>
                                <div className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
                                    1. Project Type
                                </div>
                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                                    {PROJECT_TYPES.map((type) => {
                                        const active = projectType === type.id;
                                        return (
                                            <button
                                                key={type.id}
                                                type="button"
                                                onClick={() => setProjectType(type.id)}
                                                className={`p-3.5 rounded-2xl border text-left transition-colors ${
                                                    active ? 'bg-primary-600/10 border-primary-600' : 'hover:border-primary-500/40'
                                                }`}
                                                style={{
                                                    backgroundColor: active ? undefined : 'var(--bg-main)',
                                                    borderColor: active ? undefined : 'var(--border-main)',
                                                }}
                                            >
                                                <div className="text-sm font-bold" style={{ color: 'var(--text-main)' }}>{type.label}</div>
                                                <div className="text-xs mt-1 text-primary-500 font-bold">{formatFromKes(type.baseKes)}</div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Add-ons */}
                            <div>
                                <div className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
                                    2. Optional Add-ons
                                </div>
                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                                    {ADDONS.map((addon) => {
                                        const checked = selectedAddons.includes(addon.id);
                                        return (
                                            <button
                                                key={addon.id}
                                                type="button"
                                                onClick={() => toggleAddon(addon.id)}
                                                aria-pressed={checked}
                                                className={`p-3 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors ${
                                                    checked ? 'bg-primary-600/10 border-primary-600' : 'hover:border-primary-500/40'
                                                }`}
                                                style={{
                                                    backgroundColor: checked ? undefined : 'var(--bg-main)',
                                                    borderColor: checked ? undefined : 'var(--border-main)',
                                                }}
                                            >
                                                <div className="min-w-0">
                                                    <div className="text-xs font-bold truncate" style={{ color: 'var(--text-main)' }}>{addon.label}</div>
                                                    <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>+{formatFromKes(addon.costKes)}</div>
                                                </div>
                                                <div
                                                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                                                        checked ? 'bg-primary-600 border-primary-600 text-white' : ''
                                                    }`}
                                                    style={checked ? undefined : { borderColor: 'var(--border-main)' }}
                                                >
                                                    {checked && <Check size={12} strokeWidth={3} />}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Timeline */}
                            <div>
                                <div className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
                                    3. Delivery Speed
                                </div>
                                <div className="grid sm:grid-cols-2 gap-2.5">
                                    {TIMELINES.map((t) => {
                                        const active = timeline === t.id;
                                        return (
                                            <button
                                                key={t.id}
                                                type="button"
                                                onClick={() => setTimeline(t.id)}
                                                className={`p-3.5 rounded-xl border text-left transition-colors ${
                                                    active ? 'bg-primary-600/10 border-primary-600' : 'hover:border-primary-500/40'
                                                }`}
                                                style={{
                                                    backgroundColor: active ? undefined : 'var(--bg-main)',
                                                    borderColor: active ? undefined : 'var(--border-main)',
                                                }}
                                            >
                                                <div className="text-sm font-bold" style={{ color: 'var(--text-main)' }}>{t.label}</div>
                                                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.note}</div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Estimate Summary Box */}
                        <div
                            className="lg:col-span-4 rounded-2xl border p-6 space-y-5"
                            style={{ backgroundColor: 'var(--bg-main)', borderColor: 'var(--border-main)' }}
                        >
                            <div>
                                <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                                    Estimated Total
                                </div>
                                <div className="text-3xl md:text-4xl font-black text-primary-500">
                                    {formatFromKes(estimate.totalKes)}
                                </div>
                                <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                                    40% deposit to start: <strong style={{ color: 'var(--text-main)' }}>{formatFromKes(estimate.depositKes)}</strong>
                                </div>
                            </div>

                            <div className="space-y-2 text-xs pt-4 border-t" style={{ borderColor: 'var(--border-main)' }}>
                                <div className="flex justify-between gap-2">
                                    <span style={{ color: 'var(--text-muted)' }}>Scope</span>
                                    <span className="font-bold text-right" style={{ color: 'var(--text-main)' }}>{estimate.typeObj.label}</span>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <span style={{ color: 'var(--text-muted)' }}>Est. Duration</span>
                                    <span className="font-bold" style={{ color: 'var(--text-main)' }}>{estimate.typeObj.weeks}</span>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <span style={{ color: 'var(--text-muted)' }}>Add-ons</span>
                                    <span className="font-bold" style={{ color: 'var(--text-main)' }}>{estimate.addonLabels.length}</span>
                                </div>
                            </div>

                            <div className="space-y-2.5 pt-2">
                                <a
                                    href={buildWhatsAppUrl(estimateSummary)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full py-3.5 bg-primary-600 text-white rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-primary-700 transition-colors"
                                >
                                    <MessageCircle size={16} /> Send via WhatsApp
                                </a>
                                <button
                                    type="button"
                                    onClick={() => prefillAndScrollToContact(`Quote: ${estimate.typeObj.label}`, estimateSummary)}
                                    className="w-full py-3.5 rounded-xl border font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:border-primary-500 transition-colors"
                                    style={{ borderColor: 'var(--border-main)', color: 'var(--text-main)' }}
                                >
                                    Prefill Contact Form <ArrowRight size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Pricing;
