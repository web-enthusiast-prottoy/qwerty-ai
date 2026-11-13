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
    title: 'qwertyAI — AI Implementation Agency | Autonomous Systems & Strategy',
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
    icons: {
        icon: [
            { url: '/favicon.ico', sizes: 'any' },
            { url: '/icon.svg', type: 'image/svg+xml' },
            { url: '/icon.png', type: 'image/png', sizes: '32x32' }
        ],
        apple: [
            { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
        ]
    },
    openGraph: {
        title: 'qwertyAI — AI Implementation Agency',
        description:
            'AI should make your business more money. Practical AI audits, custom automation systems, and continuous optimization.',
        url: 'https://qwertyai.com',
        type: 'website',
        locale: 'en_GB',
        siteName: 'qwertyAI',
        images: [
            {
                url: '/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'qwertyAI — AI Implementation Agency'
            }
        ]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'qwertyAI — AI Implementation Agency',
        description:
            'AI should make your business more money. Practical AI audits, custom automation systems, and continuous optimization.',
        images: ['/og-image.jpg']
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

