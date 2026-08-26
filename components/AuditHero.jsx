'use client';

import React from 'react';
import PageHero from '@/components/PageHero';

export default function AuditHero() {
    return (
        <PageHero
            badge={null}
            titleLine1="FIND THE RIGHT AI OPPORTUNITIES"
            titleLine2="BEFORE YOU SPEND."
            description="The AI Readiness Audit gives your organisation a clear, evidence-based view of where AI can create value and what must be in place for implementation to succeed. It is designed for leaders who want practical direction, not a generic list of tools."
            primaryCta={{ label: "SCHEDULE AN AUDIT", href: "#contact" }}
            secondaryCta={{ label: "WHAT THE AUDIT COVERS", href: "#coverage" }}
            metrics={null}
        />
    );
}
