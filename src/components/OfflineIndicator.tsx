import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

const OfflineIndicator = () => {
    const [isOnline, setIsOnline] = useState(
        typeof navigator !== 'undefined' ? navigator.onLine : true
    );

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    if (isOnline) return null;

    return (
        <div
            role="status"
            aria-live="polite"
            className="no-print fixed bottom-4 left-4 z-[90] flex items-center gap-2 rounded-full bg-accent-600 px-3.5 py-2 text-[11px] font-bold text-white shadow-xl"
        >
            <WifiOff size={13} />
            Offline mode — showing cached version
        </div>
    );
};

export default OfflineIndicator;
