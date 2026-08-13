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
    title: 'qwertyAI — The AI Implementation Agency',
    description:
        'qwertyAI builds autonomous intelligence systems for ambitious businesses — strategy, agents, automation and training, deployed in weeks not years.',
    keywords: [
        'AI implementation',
        'AI agency',
        'AI agents',
        'business automation',
        'AI strategy',
        'AI training'
    ],
    openGraph: {
        title: 'qwertyAI — The AI Implementation Agency',
        description:
            'A.I that saves your business time & money. Strategy, agents, automation and training, deployed in weeks not years.',
        type: 'website',
        locale: 'en_GB',
        siteName: 'qwertyAI'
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
