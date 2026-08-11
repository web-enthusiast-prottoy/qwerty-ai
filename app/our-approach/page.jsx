import React from 'react';
import PageHero from '@/components/PageHero';
import Footer from '@/components/Footer';

export const metadata = {
    title: 'Our Approach — qwertyAI',
    description: 'Successful AI implementation is not a single technical project. It is a sequence of commercial, operational and human decisions.'
};

export default function OurApproach() {
    return (
        <main className="main-wrapper">
            <PageHero 
                badge="OUR APPROACH"
                titleLine1="FROM OPPORTUNITY"
                titleLine2="TO EVERYDAY USE"
                titleLine3=""
                description="Successful AI implementation is not a single technical project. It is a sequence of commercial, operational and human decisions. Our approach keeps those decisions clear."
                primaryCta={{ label: "BOOK AN AI READINESS AUDIT", href: "/#contact" }}
                secondaryCta={{ label: "EXPLORE CAPABILITIES", href: "/capabilities" }}
            />
            {/* Additional page sections will go here */}
            <Footer />
        </main>
    );
}
