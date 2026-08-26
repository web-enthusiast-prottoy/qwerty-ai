import React from 'react';
import PageHero from '@/components/PageHero';
import ApproachFramework from '@/components/ApproachFramework';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export const metadata = {
    title: 'Our Approach — qwertyAI | From Opportunity to Everyday Use',
    description: 'Successful AI implementation is not a single technical project. It is a sequence of commercial, operational and human decisions. Our approach keeps those decisions clear.',
    openGraph: {
        title: 'Our Approach — qwertyAI | Practical AI Implementation',
        description: 'Successful AI implementation is not a single technical project. It is a sequence of commercial, operational and human decisions. Our approach keeps those decisions clear.',
        type: 'website'
    }
};

export default function FullOurApproachPage() {
    return (
        <main className="main-wrapper">
            <PageHero 
                badge={null}
                titleLine1="FROM OPPORTUNITY"
                titleLine2="TO EVERYDAY USE."
                description="Successful AI implementation is not a single technical project. It is a sequence of commercial, operational and human decisions. Our approach keeps those decisions clear."
                primaryCta={{ label: "BOOK AN AI READINESS AUDIT", href: "/ai-readiness-audit" }}
                secondaryCta={{ label: "EXPLORE METHODOLOGY", href: "#framework" }}
                metrics={[
                    { value: "6 Stages", label: "End-to-End Delivery" },
                    { value: "100% Governed", label: "Human-in-the-Loop Control" },
                    { value: "Frontline-Led", label: "User-Validated Utility" }
                ]}
            />
            <ApproachFramework />
            <CTA />
            <Footer />
        </main>
    );
}
