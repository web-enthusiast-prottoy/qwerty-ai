import React from 'react';
import AuditHero from '@/components/AuditHero';
import AuditCoverage from '@/components/AuditCoverage';
import AuditDeliverables from '@/components/AuditDeliverables';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export const metadata = {
    title: 'Book an AI Readiness Audit — QwertyAI',
    description:
        'The AI Readiness Audit gives your organisation a clear, evidence-based view of where AI can create value and what must be in place for implementation to succeed.',
    openGraph: {
        title: 'Book an AI Readiness Audit — Find the Right AI Opportunities Before You Spend',
        description:
            'Designed for leaders who want practical direction, not a generic list of tools. Evidence-based evaluation of AI value and implementation readiness.',
        type: 'website'
    }
};

export default function FullAIReadinessAuditPage() {
    return (
        <main className="main-wrapper">
            <AuditHero />
            <AuditCoverage />
            <AuditDeliverables />
            <CTA />
            <Footer />
        </main>
    );
}
