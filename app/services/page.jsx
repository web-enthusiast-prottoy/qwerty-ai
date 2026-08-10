import React from 'react';
import PageHero from '@/components/PageHero';
import ServicesDeepDive from '@/components/ServicesDeepDive';
import TechStackGrid from '@/components/TechStackGrid';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import ProcessGrid from '@/components/ProcessGrid';
import FAQAccordion from '@/components/FAQAccordion';

export const metadata = {
    title: 'Services & Capabilities — qwertyAI | Autonomous AI Implementation',
    description: 'Explore qwertyAI services: AI strategy, intelligent workflow automation, autonomous AI agents, enterprise RAG knowledge systems, and team upskilling.',
    openGraph: {
        title: 'Services & Capabilities — qwertyAI',
        description: 'Engineered for value. Deployed in weeks. Discover how qwertyAI designs and deploys custom AI systems for ambitious businesses.',
        type: 'website'
    }
};

export default function ServicesPage() {
    return (
        <main className="main-wrapper">
            {/* Services Page Premium SaaS Hero Section */}
            <PageHero
                badge={null}
                titleLine1="ENGINEERED FOR VALUE."
                titleLine2="DEPLOYED IN WEEKS."
                description="We help ambitious businesses build, integrate, and scale practical AI systems — reducing operational drag, eliminating manual work, and reclaiming capacity."
                primaryCta={{ label: "BOOK AN AI READINESS AUDIT", href: "#contact" }}
                secondaryCta={{ label: "EXPLORE CAPABILITIES", href: "#capabilities" }}
                metrics={[
                    { value: "14-28 Days", label: "Average Time to Production" },
                    { value: "100%", label: "Human Oversight & Governance" },
                    { value: "4.8x", label: "Avg Reclaimed Operational ROI" }
                ]}
            />

            {/* Deep-Dive Interactive Capability Breakdown & Live Architecture SVG Diagrams */}
            <div id="capabilities">
                <ServicesDeepDive />
            </div>

            {/* Enterprise Tech Stack & Integrations Grid */}
            <TechStackGrid />

            {/* Implementation Process */}
            <ProcessGrid />

            {/* Frequently Asked Questions */}
            <FAQAccordion />

            {/* ROI Calculator & Consultation Section */}
            <CTA />

            {/* Site Footer */}
            <Footer />
        </main>
    );
}
