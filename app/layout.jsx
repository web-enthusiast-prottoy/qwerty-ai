import { Outfit } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const outfit = Outfit({
    subsets: ['latin'],
    weight: ['300', '400', '500', '600', '700'],
    variable: '--font-outfit',
    display: 'swap'
});

export const metadata = {
    metadataBase: new URL('https://qwertyai.com'),
    title: 'qwertyAI — AI Implementation Agency | Launching December 1, 2026',
    description:
        'qwertyAI helps businesses use AI to save time, reduce costs, increase capacity and make more money. Strategy, agents, automation and training.',
    keywords: [
        'AI implementation',
        'AI agency',
        'AI agents',
        'business automation',
        'AI strategy',
        'AI training',
        'Maidstone AI'
    ],
    openGraph: {
        title: 'qwertyAI — AI Implementation Agency',
        description:
            'AI should make your business more money. Practical AI audits, custom automation systems, and continuous optimization. Launching 1 December 2026.',
        url: 'https://qwertyai.com',
        type: 'website',
        locale: 'en_GB',
        siteName: 'qwertyAI'
    },
    twitter: {
        card: 'summary_large_image',
        title: 'qwertyAI — AI Implementation Agency',
        description:
            'AI should make your business more money. Practical AI audits, custom automation systems, and continuous optimization. Launching 1 December 2026.'
    },
    robots: {
        index: true,
        follow: true
    }
};

export const viewport = {
    width: 'device-width',
    initialScale: 1
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning className={`js-enabled ${outfit.variable}`}>
            <head>
                <script async src="https://www.googletagmanager.com/gtag/js?id=G-EMFFRXY3N4"></script>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                            window.dataLayer = window.dataLayer || [];
                            function gtag(){dataLayer.push(arguments);}
                            gtag('js', new Date());
                            gtag('config', 'G-EMFFRXY3N4');
                        `
                    }}
                />
            </head>
            <body suppressHydrationWarning>
                <div className="page-wrapper">
                    <Navbar />
                    {children}
                </div>
            </body>
        </html>
    );
}

