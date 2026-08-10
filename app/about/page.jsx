import React from 'react';
import PageHero from '@/components/PageHero';
import WhyQwertyExists from '@/components/WhyQwertyExists';
import AboutDetails from '@/components/AboutDetails';
import Footer from '@/components/Footer';

export const metadata = {
    title: 'Why QwertyAI Exists — AI Implementation Agency Maidstone, Kent',
    description: 'QwertyAI closes the gap between AI tools and business reality. We combine commercial thinking, process design, implementation, training, and governance across the UK.',
    openGraph: {
        title: 'Why QwertyAI Exists | AI Expertise Built Around Business Reality',
        description: 'We combine commercial thinking, process design, implementation, training and governance for organisations across the UK.',
        type: 'website'
    }
};

export default function AboutPage() {
    return (
        <main className="main-wrapper">
            {/* About Page Hero Section */}
            <PageHero
                badge={null}
                titleLine1="AI EXPERTISE,"
                titleLine2="BUILT AROUND BUSINESS REALITY."
                description="QwertyAI is an AI implementation agency based in Maidstone, Kent, supporting organisations across the UK. We help established businesses understand where AI can create value, put the right systems in place and give their teams the skills to use them properly."
                primaryCta={{ label: "BOOK AN AI READINESS AUDIT", href: "/#contact" }}
                secondaryCta={{ label: "EXPLORE OUR SERVICES", href: "/services" }}
                metrics={[
                    { value: "Maidstone, Kent", label: "UK Headquarters" },
                    { value: "UK-Wide", label: "Organisation Support" },
                    { value: "End-to-End", label: "Strategy, Systems & Training" }
                ]}
            />

            {/* Why QwertyAI Exists Section */}
            <WhyQwertyExists />

            {/* About Details Section */}
            <AboutDetails />

            {/* Site Footer */}
            <Footer />
        </main>
    );
}
