import { useState } from 'react';
import { Download, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
    className?: string;
    label?: string;
}

const PWAInstallButton = ({ className = '', label = 'Install App' }: PWAInstallButtonProps) => {
    const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
    const [showIOSGuide, setShowIOSGuide] = useState(false);

    if (isInstalled) return null;

    if (isInstallable) {
        return (
            <button
                type="button"
                onClick={install}
                className={
                    className ||
                    'inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-primary-600 to-accent-600 text-white text-xs font-bold uppercase tracking-wider shadow-md hover:opacity-90 transition-opacity'
                }
            >
                <Download size={14} />
                {label}
            </button>
        );
    }

    if (isIOS) {
        return (
            <>
                <button
                    type="button"
                    onClick={() => setShowIOSGuide(true)}
                    className={
                        className ||
                        'inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold uppercase tracking-wider hover:border-accent-500 transition-colors'
                    }
                    style={
                        className
                            ? undefined
                            : {
                                  borderColor: 'var(--border-main)',
                                  color: 'var(--text-main)',
                                  backgroundColor: 'var(--bg-surface)',
                              }
                    }
                >
                    <Download size={14} className="text-accent-500" />
                    {label}
                </button>

                {showIOSGuide && (
                    <div
                        className="fixed inset-0 z-[130] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                        onClick={() => setShowIOSGuide(false)}
                    >
                        <div
                            className="w-full max-w-sm rounded-2xl border p-6 shadow-2xl"
                            style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-main)',
                                color: 'var(--text-main)',
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-base font-black">Install on iPhone / iPad</h3>
                                <button
                                    type="button"
                                    aria-label="Close install guide"
                                    onClick={() => setShowIOSGuide(false)}
                                    className="w-8 h-8 rounded-full border flex items-center justify-center"
                                    style={{ borderColor: 'var(--border-main)' }}
                                >
                                    <X size={15} />
                                </button>
                            </div>
                            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                                1. Tap the <strong>Share</strong> button in Safari.<br />
                                2. Scroll down and tap <strong>Add to Home Screen</strong>.
                            </p>
                        </div>
                    </div>
                )}
            </>
        );
    }

    return null;
};

export default PWAInstallButton;
