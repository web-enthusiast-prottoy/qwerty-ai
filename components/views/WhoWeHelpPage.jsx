import React from 'react';
import PageHero from '@/components/PageHero';
import TargetAudiences from '@/components/TargetAudiences';
import Footer from '@/components/Footer';

export const metadata = {
    title: 'Who We Help | QwertyAI',
    description: 'We partner with ambitious leaders, regulated institutions, product teams, and fast-growing operations to deploy production-grade AI systems.',
};

export default function FullWhoWeHelpPage() {
    return (
        <main>
            <PageHero 
                titleLine1="ARCHITECTED FOR HIGH-STAKES"
                titleLine2="ENTERPRISE ENVIRONMENTS."
                titleLine3=""
                description="We partner with ambitious leaders, regulated institutions, product engineering teams, and fast-growing operations to deploy production-grade AI systems that eliminate bottlenecks and reclaim capacity."
                primaryCta={{ label: "SEE OUR AUDIENCES", href: "#audiences" }}
                secondaryCta={{ label: "BOOK AN AUDIT", href: "/ai-readiness-audit" }}
                metrics={[
                    { value: "10-250", label: "Employee Organizations" },
                    { value: "100%", label: "Strict Human Oversight" },
                    { value: "Sub-500ms", label: "Response SLAs" }
                ]}
            />
            <div id="audiences">
                <TargetAudiences />
            </div>
            <Footer />
        </main>
    );
}
