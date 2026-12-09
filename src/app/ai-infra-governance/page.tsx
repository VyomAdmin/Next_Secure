import { SOCIAL_IMAGES } from '@/lib/seo';
import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/ai-infra-governance/Hero';
import CorePillars from '@/components/sections/ai-infra-governance/CorePillars';
import ArchitectureLifecycle from '@/components/sections/ai-infra-governance/ArchitectureLifecycle';
import WhyValinzTech from '@/components/sections/ai-infra-governance/WhyValinzTech';
import AIFAQ from '@/components/sections/ai-infra-governance/AIFAQ';
import AIFinalCTA from '@/components/sections/ai-infra-governance/AIFinalCTA';
import { aiInfraServiceSchema } from '@/lib/structuredData';

export const metadata: Metadata = {
    title: 'AI Governance & Compliance: EU AI Act, ISO 42001, NIST AI RMF',
    description:
        'AI governance and compliance advisory (EU AI Act, ISO/IEC 42001, NIST AI RMF, MeitY) plus enterprise AI compute sizing and high-throughput model pipeline engineering.',
    alternates: {
        canonical: '/ai-infra-governance',
    },
    openGraph: { images: SOCIAL_IMAGES,
        title: 'AI Governance & Compliance: EU AI Act, ISO 42001, NIST AI RMF | ValinzTech',
        url: '/ai-infra-governance',
    },
};

export default function AIInfraGovernancePage() {
    return (
        <div className="flex flex-col min-h-screen bg-[#050A18]">
            <Header />
            <main className="flex-grow">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(aiInfraServiceSchema) }}
                />
                <Hero />
                <CorePillars />
                <ArchitectureLifecycle />
                <WhyValinzTech />
                <AIFAQ />
                <AIFinalCTA />
            </main>
            <Footer />
        </div>
    );
}

