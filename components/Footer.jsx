'use client';

import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CAPABILITIES_LINKS = [
    { label: 'AI Strategy & Roadmap', href: '#services' },
    { label: 'Autonomous Agents', href: '#services' },
    { label: 'Workflow Automation', href: '#services' },
    { label: 'Custom LLM Architecture', href: '#services' },
    { label: 'Team Upskilling', href: '#ai-training' },
    { label: 'Security & Governance', href: '#services' }
];

const RESOURCE_LINKS = [
    { label: 'ROI Calculator', href: '#contact' },
    { label: 'Who We Help', href: '#who-we-help' },
    { label: 'Manifesto', href: '#about' },
    { label: 'Case Studies', href: '#insights' },
    { label: 'Insights & Benchmarks', href: '#insights' },
    { label: 'Contact Team', href: '#contact' }
];

const SOCIAL_ICONS = [
    {
        label: 'X / Twitter',
        href: 'https://x.com',
        icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        )
    },
    {
        label: 'LinkedIn',
        href: 'https://linkedin.com',
        icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
        )
    },
    {
        label: 'GitHub',
        href: 'https://github.com',
        icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
        )
    },
    {
        label: 'Discord',
        href: 'https://discord.com',
        icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
            </svg>
        )
    }
];

export default function Footer() {
    const footerRef = useRef(null);
    const brandTextRef = useRef(null);
    
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    // GSAP Animations
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Reveal columns on scroll into view
            gsap.fromTo(
                '.footer_col',
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.footer_grid',
                        start: 'top 85%'
                    }
                }
            );

            // Giant Brand Letters Stagger Reveal
            const letters = footerRef.current?.querySelectorAll('.footer_letter');
            if (letters && letters.length > 0) {
                gsap.fromTo(
                    letters,
                    { y: 60, opacity: 0, scaleY: 0.7 },
                    {
                        y: 0,
                        opacity: 1,
                        scaleY: 1,
                        duration: 0.9,
                        stagger: 0.04,
                        ease: 'power4.out',
                        scrollTrigger: {
                            trigger: '.footer_brand_display',
                            start: 'top 90%'
                        }
                    }
                );
            }

            // Equalizer Bars Animation
            const eqBars = footerRef.current?.querySelectorAll('.footer_eq_bar');
            if (eqBars && eqBars.length > 0) {
                eqBars.forEach((bar, idx) => {
                    gsap.to(bar, {
                        scaleY: 'random(0.2, 1)',
                        duration: 'random(0.4, 0.9)',
                        repeat: -1,
                        yoyo: true,
                        ease: 'sine.inOut',
                        delay: idx * 0.05
                    });
                });
            }
        }, footerRef);

        return () => ctx.revert();
    }, []);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email.trim()) {
            setSubscribed(true);
            setEmail('');
            setTimeout(() => setSubscribed(false), 5000);
        }
    };

    const bigTitleLetters = 'QWERTY AI'.split('');

    return (
        <footer className="section_footer" ref={footerRef} id="footer">
            <div className="padding-global">
                <div className="container-large">
                    <div className="padding-section-medium">
                        {/* Main Grid Columns */}
                        <div className="footer_grid">
                            {/* Column 1: Brand */}
                            <div className="footer_col footer_col_brand">
                                <a href="#" className="nav_brand footer_brand_logo" aria-label="qwertyAI home">
                                    <span className="nav_logo-mark">
                                        <span className="nav_logo-q">Q</span>
                                        <span className="nav_logo-ai">AI</span>
                                    </span>
                                    <span className="nav_wordmark">
                                        <span className="nav_wordmark-text">qwerty</span>
                                        <span className="nav_wordmark-accent">AI</span>
                                    </span>
                                </a>

                                <p className="footer_brand_desc">
                                    Engineering high-impact autonomous AI systems, custom agent workforces, and enterprise LLM infrastructure for ambitious businesses.
                                </p>
                            </div>

                            {/* Column 2: Capabilities */}
                            <div className="footer_col">
                                <h3 className="footer_col_title">CAPABILITIES</h3>
                                <ul className="footer_link_list">
                                    {CAPABILITIES_LINKS.map((link, idx) => (
                                        <li key={idx} className="footer_link_item">
                                            <a href={link.href} className="footer_link">
                                                <span className="footer_link_arrow">→</span>
                                                <span className="footer_link_label">{link.label}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Column 3: Resources */}
                            <div className="footer_col">
                                <h3 className="footer_col_title">RESOURCES</h3>
                                <ul className="footer_link_list">
                                    {RESOURCE_LINKS.map((link, idx) => (
                                        <li key={idx} className="footer_link_item">
                                            <a href={link.href} className="footer_link">
                                                <span className="footer_link_arrow">→</span>
                                                <span className="footer_link_label">{link.label}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Column 4: Newsletter & Socials */}
                            <div className="footer_col footer_col_connect">
                                <h3 className="footer_col_title">INSIDE THE ENGINE</h3>
                                <p className="footer_newsletter_lead">
                                    Receive technical breakdowns, AI agent benchmarks, and quarterly deployment updates.
                                </p>

                                <form className="footer_newsletter_form" onSubmit={handleSubscribe}>
                                    <div className="footer_input_wrapper">
                                        <input
                                            type="email"
                                            className="footer_newsletter_input"
                                            placeholder="your.email@company.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                            aria-label="Work Email Address"
                                        />
                                        <button type="submit" className="footer_newsletter_btn" aria-label="Subscribe to newsletter">
                                            <span>JOIN</span>
                                            <span className="footer_btn_icon">→</span>
                                        </button>
                                    </div>
                                    {subscribed && (
                                        <div className="footer_subscribe_success">
                                            ✓ SUBSCRIBED TO QWERTY INTEL
                                        </div>
                                    )}
                                </form>

                                <div className="footer_socials_wrapper">
                                    <div className="footer_socials_title">CONNECT</div>
                                    <div className="footer_socials_list">
                                        {SOCIAL_ICONS.map((soc, idx) => (
                                            <a
                                                key={idx}
                                                href={soc.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="footer_social_icon_btn"
                                                aria-label={soc.label}
                                                title={soc.label}
                                            >
                                                {soc.icon}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Giant Kinetic Display Banner */}
                        <div className="footer_brand_display" ref={brandTextRef}>
                            <div className="footer_brand_display_inner">
                                {bigTitleLetters.map((char, index) => (
                                    <span key={index} className="footer_letter">
                                        {char === ' ' ? '\u00A0' : char}
                                    </span>
                                ))}
                            </div>
                            
                            {/* Equalizer Wave Pattern Accent */}
                            <div className="footer_eq_container" aria-hidden="true">
                                {Array.from({ length: 48 }).map((_, i) => (
                                    <span key={i} className="footer_eq_bar" />
                                ))}
                            </div>
                        </div>

                        {/* Bottom Metadata & Legal Bar */}
                        <div className="footer_bottom">
                            <div className="footer_bottom_left">
                                <span className="footer_copyright">
                                    © {new Date().getFullYear()} QWERTY AI LTD. ALL RIGHTS RESERVED.
                                </span>
                            </div>

                            <div className="footer_bottom_center">
                                <a href="#" className="footer_legal_link">PRIVACY POLICY</a>
                                <span className="footer_legal_sep">•</span>
                                <a href="#" className="footer_legal_link">TERMS OF SERVICE</a>
                                <span className="footer_legal_sep">•</span>
                                <a href="#" className="footer_legal_link">SECURITY & GOVERNANCE</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
