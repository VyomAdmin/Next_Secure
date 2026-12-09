import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
    title: 'Page not found',
    robots: { index: false, follow: true },
    alternates: { canonical: null },
};

const links = [
    { href: '/services', label: 'Services' },
    { href: '/dpdpa-compliance', label: 'DPDPA Compliance' },
    { href: '/ai-infra-governance', label: 'AI Governance & Infra' },
    { href: '/contact', label: 'Contact' },
];

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col bg-[#050A18]">
            <Header />
            <main className="flex flex-grow flex-col items-center justify-center px-6 py-40 text-center">
                <h1 className="mb-4 text-4xl font-black text-white md:text-6xl">Page not found</h1>
                <p className="mb-10 max-w-xl text-slate-300">
                    The page you are looking for does not exist or has moved. Try one of these instead.
                </p>
                <ul className="flex flex-wrap justify-center gap-4">
                    {links.map((l) => (
                        <li key={l.href}>
                            <Link href={l.href} className="rounded-xl border border-white/20 px-6 py-3 font-bold text-white hover:border-[#64ffda] hover:text-[#64ffda]">
                                {l.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </main>
            <Footer />
        </div>
    );
}
