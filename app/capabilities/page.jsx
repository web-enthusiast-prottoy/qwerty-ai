import React from 'react';
import PageHero from '@/components/PageHero';
import CapabilityBentoGrid from '@/components/CapabilityBentoGrid';
import GovernanceBenchmarkGrid from '@/components/GovernanceBenchmarkGrid';
import ProcessGrid from '@/components/ProcessGrid';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export const metadata = {
    title: 'Capabilities — qwertyAI | Enterprise AI Architecture & Autonomous Systems',
    description: 'Explore qwertyAI capabilities: custom autonomous AI agents, hybrid vector & knowledge graph RAG, multi-LLM routing, and zero-trust security guardrails.',
    openGraph: {
        title: 'Capabilities — qwertyAI | Enterprise AI Systems',
        description: 'Engineered for scale. Sub-500ms pipeline latency, zero-trust security, and 100% deterministic human oversight.',
        type: 'website'
    }
};

export default function CapabilitiesPage() {
    return (
        <main className="main-wrapper">
            {/* Capabilities Hero Section — No borders, no tag lines, matching site structure */}
            <PageHero
                badge={null}
                titleLine1="AUTONOMOUS AGENTS."
                titleLine2="ENTERPRISE DATA RAG."
                titleLine3="ZERO-TRUST GOVERNANCE."
                description="We design, build, and deploy custom autonomous AI agents, enterprise RAG knowledge architectures, and deterministic workflow engines engineered for security, speed, and real business impact."
                primaryCta={{ label: "EXPLORE ARCHITECTURE", href: "#matrix" }}
                secondaryCta={{ label: "BOOK AN AI AUDIT", href: "#contact" }}
                borderless={true}
                metrics={[
                    { value: "< 500ms", label: "Pipeline Latency SLA" },
                    { value: "100%", label: "Deterministic Guardrails" },
                    { value: "Zero-Trust", label: "Data Security Standard" }
                ]}
            />

            {/* Asymmetrical Bento Grid — Core Capabilities */}
            <CapabilityBentoGrid />

            {/* Governance Benchmark Matrix */}
            <GovernanceBenchmarkGrid />

            {/* Operational Roadmap — 4-Step Process Timeline */}
            <ProcessGrid />

            {/* High-Conversion Audit & Consultation CTA */}
            <CTA />

            {/* Site Footer */}
            <Footer />
        </main>
    );
}
