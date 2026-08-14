'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

export default function NotFound() {
    useEffect(() => {
        document.body.classList.add('has-404-page');
        return () => {
            document.body.classList.remove('has-404-page');
        };
    }, []);

    return (
        <main className="coming-soon_wrapper" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
            <div style={{ maxWidth: '520px', width: '100%' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
                    <span className="coming-soon_brand-mark">Q</span>
                    <span className="coming-soon_brand-name">
                        qwerty<span className="text-signal">AI</span>
                    </span>
                </div>
                
                <div style={{ fontFamily: 'var(--font--family-main, monospace)', fontSize: '5rem', fontWeight: 700, color: 'var(--color--signal, #c8ff00)', lineHeight: 1, marginBottom: '1rem', letterSpacing: '-0.05em' }}>
                    404
                </div>

                <h1 style={{ fontSize: 'var(--heading--h2-size)', fontWeight: 300, color: 'var(--color--bone)', letterSpacing: 'var(--tracking--tight)', marginBottom: '1rem' }}>
                    Page Not Found
                </h1>

                <p style={{ color: 'var(--color--ash)', fontSize: 'var(--text-size--regular)', lineHeight: 1.6, marginBottom: '2.5rem' }}>
                    The page or intelligence module you requested does not exist or has been relocated.
                </p>

                <Link href="/" className="coming-soon_submit-btn" style={{ display: 'inline-flex', textDecoration: 'none' }}>
                    <span>Return to Home</span>
                    <svg width="14" height="14" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.5 6H9.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M6 2.5L9.5 6L6 9.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </Link>
            </div>
        </main>
    );
}
