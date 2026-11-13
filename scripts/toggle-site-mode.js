/**
 * QwertyAI Site Mode Switcher
 * Usage:
 *   node scripts/toggle-site-mode.js launching   -> Launching page on home, all other pages accessible & Navbar enabled
 *   node scripts/toggle-site-mode.js full        -> Full home page & all pages accessible & Navbar enabled
 *   node scripts/toggle-site-mode.js coming-soon -> Coming Soon only, subpages redirected & Navbar hidden
 */

const fs = require('fs');
const path = require('path');

const mode = process.argv[2];

if (mode !== 'full' && mode !== 'coming-soon' && mode !== 'launching') {
    console.log('Usage: node scripts/toggle-site-mode.js [launching|full|coming-soon]');
    process.exit(1);
}

const ROOT = path.resolve(__dirname, '..');

const PAGES = {
    'app/page.jsx': {
        full: `'use client';\n\nimport FullHomePage from '@/components/views/HomePage';\n\nexport default function Home() {\n    return <FullHomePage />;\n}\n`,
        launching: `'use client';\n\nimport React from 'react';\nimport ComingSoon from '@/components/ComingSoon';\n\nexport default function Home() {\n    return <ComingSoon />;\n}\n`,
        'coming-soon': `'use client';\n\nimport React from 'react';\nimport ComingSoon from '@/components/ComingSoon';\n\nexport default function Home() {\n    return <ComingSoon />;\n}\n`
    },
    'app/about/page.jsx': {
        full: `import FullAboutPage, { metadata } from '@/components/views/AboutPage';\n\nexport { metadata };\nexport default FullAboutPage;\n`,
        launching: `import FullAboutPage, { metadata } from '@/components/views/AboutPage';\n\nexport { metadata };\nexport default FullAboutPage;\n`,
        'coming-soon': `import { redirect } from 'next/navigation';\n\nexport default function AboutPage() {\n    redirect('/');\n}\n`
    },
    'app/services/page.jsx': {
        full: `import FullServicesPage, { metadata } from '@/components/views/ServicesPage';\n\nexport { metadata };\nexport default FullServicesPage;\n`,
        launching: `import FullServicesPage, { metadata } from '@/components/views/ServicesPage';\n\nexport { metadata };\nexport default FullServicesPage;\n`,
        'coming-soon': `import { redirect } from 'next/navigation';\n\nexport default function ServicesPage() {\n    redirect('/');\n}\n`
    },
    'app/who-we-help/page.jsx': {
        full: `import FullWhoWeHelpPage, { metadata } from '@/components/views/WhoWeHelpPage';\n\nexport { metadata };\nexport default FullWhoWeHelpPage;\n`,
        launching: `import FullWhoWeHelpPage, { metadata } from '@/components/views/WhoWeHelpPage';\n\nexport { metadata };\nexport default FullWhoWeHelpPage;\n`,
        'coming-soon': `import { redirect } from 'next/navigation';\n\nexport default function WhoWeHelpPage() {\n    redirect('/');\n}\n`
    },
    'app/our-approach/page.jsx': {
        full: `import FullOurApproachPage, { metadata } from '@/components/views/OurApproachPage';\n\nexport { metadata };\nexport default FullOurApproachPage;\n`,
        launching: `import FullOurApproachPage, { metadata } from '@/components/views/OurApproachPage';\n\nexport { metadata };\nexport default FullOurApproachPage;\n`,
        'coming-soon': `import { redirect } from 'next/navigation';\n\nexport default function OurApproach() {\n    redirect('/');\n}\n`
    },
    'app/ai-readiness-audit/page.jsx': {
        full: `import FullAIReadinessAuditPage, { metadata } from '@/components/views/AIReadinessAuditPage';\n\nexport { metadata };\nexport default FullAIReadinessAuditPage;\n`,
        launching: `import FullAIReadinessAuditPage, { metadata } from '@/components/views/AIReadinessAuditPage';\n\nexport { metadata };\nexport default FullAIReadinessAuditPage;\n`,
        'coming-soon': `import { redirect } from 'next/navigation';\n\nexport default function AIReadinessAuditPage() {\n    redirect('/');\n}\n`
    },
    'app/capabilities/page.jsx': {
        full: `import FullWhoWeHelpPage, { metadata } from '@/components/views/WhoWeHelpPage';\n\nexport { metadata };\nexport default FullWhoWeHelpPage;\n`,
        launching: `import FullWhoWeHelpPage, { metadata } from '@/components/views/WhoWeHelpPage';\n\nexport { metadata };\nexport default FullWhoWeHelpPage;\n`,
        'coming-soon': `import { redirect } from 'next/navigation';\n\nexport default function CapabilitiesPage() {\n    redirect('/');\n}\n`
    },
    'app/audit/page.jsx': {
        full: `import FullAIReadinessAuditPage, { metadata } from '@/components/views/AIReadinessAuditPage';\n\nexport { metadata };\nexport default FullAIReadinessAuditPage;\n`,
        launching: `import FullAIReadinessAuditPage, { metadata } from '@/components/views/AIReadinessAuditPage';\n\nexport { metadata };\nexport default FullAIReadinessAuditPage;\n`,
        'coming-soon': `import { redirect } from 'next/navigation';\n\nexport default function AuditPage() {\n    redirect('/');\n}\n`
    },
    'app/contact/page.jsx': {
        full: `import FullAIReadinessAuditPage, { metadata } from '@/components/views/AIReadinessAuditPage';\n\nexport { metadata };\nexport default FullAIReadinessAuditPage;\n`,
        launching: `import FullAIReadinessAuditPage, { metadata } from '@/components/views/AIReadinessAuditPage';\n\nexport { metadata };\nexport default FullAIReadinessAuditPage;\n`,
        'coming-soon': `import { redirect } from 'next/navigation';\n\nexport default function ContactPage() {\n    redirect('/');\n}\n`
    },
    'app/countdown/page.jsx': {
        full: `'use client';\n\nimport React from 'react';\nimport ComingSoon from '@/components/ComingSoon';\n\nexport default function CountdownDraftPage() {\n    return <ComingSoon />;\n}\n`,
        launching: `'use client';\n\nimport React from 'react';\nimport ComingSoon from '@/components/ComingSoon';\n\nexport default function CountdownDraftPage() {\n    return <ComingSoon />;\n}\n`,
        'coming-soon': `'use client';\n\nimport React from 'react';\nimport ComingSoon from '@/components/ComingSoon';\n\nexport default function CountdownDraftPage() {\n    return <ComingSoon />;\n}\n`
    },
    'app/coming-soon/page.jsx': {
        full: `'use client';\n\nimport React from 'react';\nimport ComingSoon from '@/components/ComingSoon';\n\nexport default function ComingSoonDraftPage() {\n    return <ComingSoon />;\n}\n`,
        launching: `'use client';\n\nimport React from 'react';\nimport ComingSoon from '@/components/ComingSoon';\n\nexport default function ComingSoonDraftPage() {\n    return <ComingSoon />;\n}\n`,
        'coming-soon': `'use client';\n\nimport React from 'react';\nimport ComingSoon from '@/components/ComingSoon';\n\nexport default function ComingSoonDraftPage() {\n    return <ComingSoon />;\n}\n`
    }
};

const layoutPath = path.join(ROOT, 'app/layout.jsx');
let layoutContent = fs.readFileSync(layoutPath, 'utf8');

if (mode === 'full' || mode === 'launching') {
    if (!layoutContent.includes("import Navbar from '@/components/Navbar';")) {
        layoutContent = layoutContent.replace(
            "import './globals.css';",
            "import Navbar from '@/components/Navbar';\nimport './globals.css';"
        );
    }
    if (!layoutContent.includes('<Navbar />')) {
        layoutContent = layoutContent.replace(
            '<div className="page-wrapper">\n                    {children}',
            '<div className="page-wrapper">\n                    <Navbar />\n                    {children}'
        );
    }
} else {
    layoutContent = layoutContent.replace(
        "import Navbar from '@/components/Navbar';\n",
        ""
    );
    layoutContent = layoutContent.replace(
        "                    <Navbar />\n",
        ""
    );
}

fs.writeFileSync(layoutPath, layoutContent, 'utf8');

for (const [relPath, content] of Object.entries(PAGES)) {
    const fullPath = path.join(ROOT, relPath);
    fs.writeFileSync(fullPath, content[mode], 'utf8');
}

console.log(`\n✅ Site mode successfully switched to: [${mode.toUpperCase()}]`);
console.log('Run "npm run build" to update static export.\n');
