'use client';

import { useEffect, useSyncExternalStore } from 'react';

const KEY = 'vt-analytics-consent';
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

const subscribe = (cb: () => void) => {
    window.addEventListener('vt-consent', cb);
    return () => window.removeEventListener('vt-consent', cb);
};
const read = () => localStorage.getItem(KEY) ?? 'unset';

const decide = (value: 'yes' | 'no') => {
    localStorage.setItem(KEY, value);
    window.dispatchEvent(new Event('vt-consent'));
};

// Microsoft Clarity loads only after the visitor accepts; nothing renders when no project id is configured.
export default function AnalyticsConsent() {
    const consent = useSyncExternalStore(subscribe, read, () => 'unset');

    useEffect(() => {
        if (!CLARITY_ID || consent !== 'yes' || document.getElementById('clarity-script')) return;
        const s = document.createElement('script');
        s.id = 'clarity-script';
        s.async = true;
        s.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
        document.head.appendChild(s);
    }, [consent]);

    if (!CLARITY_ID || consent !== 'unset') return null;

    return (
        <div role="dialog" aria-label="Analytics consent" className="fixed bottom-24 left-4 right-4 z-[110] rounded-2xl border border-white/20 bg-[#0a1226] p-4 text-sm text-slate-200 shadow-2xl lg:bottom-4 lg:left-auto lg:max-w-md">
            <p className="mb-3">
                We use Microsoft Clarity to record anonymised site sessions so we can improve the site. See our{' '}
                <a href="/privacy-policy" className="underline">privacy policy</a>.
            </p>
            <div className="flex gap-3">
                <button onClick={() => decide('yes')} className="rounded-xl bg-[#64ffda] px-4 py-2 font-bold text-black">Accept</button>
                <button onClick={() => decide('no')} className="rounded-xl border border-white/30 px-4 py-2 font-bold text-white">Decline</button>
            </div>
        </div>
    );
}
