import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import ServicesPlaceholder from '@/components/ServicesPlaceholder';
import Manifesto from '@/components/Manifesto';
import GetStarted from '@/components/GetStarted';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
    return (
        <>
            <Hero />
            <Stats />
            <ServicesPlaceholder />
            <Manifesto />
            <GetStarted />
            <CTA />
            <Footer />
        </>
    );
}

