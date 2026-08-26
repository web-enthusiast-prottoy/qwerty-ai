'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitText from '@/components/SplitText';
import ParticleField from '@/components/ParticleField';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export default function PageHero({
    badge = null,
    titleLine1 = "ENGINEERED FOR VALUE.",
    titleLine2 = "DEPLOYED IN WEEKS.",
    titleLine3 = "",
    description = "We help ambitious businesses build, integrate, and scale practical AI systems — reducing operational drag, eliminating manual work, and reclaiming capacity.",
    primaryCta = { label: "BOOK AN AI READINESS AUDIT", href: "/ai-readiness-audit" },
    secondaryCta = { label: "EXPLORE CAPABILITIES", href: "#capabilities" },
    borderless = false,
    metrics = [
        { value: "14-28 Days", label: "Average Time to Production" },
        { value: "100%", label: "Human Oversight & Governance" },
        { value: "4.8x", label: "Avg Reclaimed Operational ROI" }
    ],
    children = null
}) {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const heroTl = gsap.timeline({
                defaults: { ease: 'power3.out' },
                delay: 0.2
            });

            // Badge entrance if present
            if (badge) {
                heroTl.fromTo(
                    '.page-hero_badge',
                    { y: 16, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.5 }
                );
            }

            // Heading reveal word by word
            const headingWords = sectionRef.current?.querySelectorAll('[data-split-heading] [data-split-word]');
            if (headingWords?.length) {
                heroTl.fromTo(
                    headingWords,
                    { yPercent: 105 },
                    { yPercent: 0, duration: 0.8, stagger: 0.05, ease: 'power4.out' },
                    badge ? '-=0.3' : 0
                );
            }

            // Body text word by word
            const bodyWords = sectionRef.current?.querySelectorAll('[data-split-body] [data-split-word]');
            if (bodyWords?.length) {
                heroTl.fromTo(
                    bodyWords,
                    { yPercent: 105 },
                    { yPercent: 0, duration: 0.5, stagger: 0.015, ease: 'power3.out' },
                    '-=0.5'
                );
            }

            // Buttons fade up
            heroTl.fromTo(
                '.page-hero_actions',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5 },
                '-=0.3'
            );

            // Metrics bar entrance
            if (metrics && metrics.length > 0) {
                heroTl.fromTo(
                    '.page-hero_metric-item',
                    { y: 24, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
                    '-=0.2'
                );
            }

            // Custom children / decision cards entrance
            const customCards = sectionRef.current?.querySelectorAll('.approach-decision-card, .page-hero_custom-content');
            if (customCards?.length) {
                heroTl.fromTo(
                    customCards,
                    { y: 24, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
                    '-=0.2'
                );
            }

        }, sectionRef);

        return () => ctx.revert();
    }, []); // Run only once on mount to prevent loop on object/array prop updates


    return (
        <section className="section_page-hero" ref={sectionRef}>
            <ParticleField density={60} />
            <div className="padding-global page-hero_content">
                <div className="container-large">
                    <div className="padding-section-large">
                        
                        {/* Premium SaaS Eyebrow Badge (Rendered only if badge is provided) */}
                        {badge && (
                            <div className="page-hero_badge-wrapper">
                                <span className="page-hero_badge">
                                    <span className="page-hero_badge-dot" />
                                    {badge}
                                </span>
                            </div>
                        )}

                        {/* High-Impact SaaS Display Title */}
                        <h1 className="heading-display page-hero_heading" data-split-heading>
                            {titleLine1 && (
                                <span className="hero_line">
                                    <SplitText mode="words">{titleLine1}</SplitText>
                                </span>
                            )}
                            {titleLine2 && (
                                <span className="hero_line hero_line--signal">
                                    <SplitText mode="words">{titleLine2}</SplitText>
                                </span>
                            )}
                            {titleLine3 && (
                                <span className="hero_line">
                                    <SplitText mode="words">{titleLine3}</SplitText>
                                </span>
                            )}
                        </h1>

                        {/* Subtitle Description - Perfectly Centered */}
                        <div className="page-hero_text-wrapper">
                            <p className="hero_text page-hero_text" data-split-body>
                                <SplitText mode="words">{description}</SplitText>
                            </p>
                        </div>

                        {/* CTA Buttons */}
                        <div className="hero_actions page-hero_actions">
                            {primaryCta && (
                                <a href={primaryCta.href} className="button">
                                    <span className="button_text">{primaryCta.label}</span>
                                    <svg
                                        className="button_icon is-medium"
                                        width="14"
                                        height="14"
                                        viewBox="0 0 14 14"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M2.91667 7H11.0833"
                                            stroke="currentColor"
                                            strokeWidth="1.16667"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <path
                                            d="M7 2.91667L11.0833 7L7 11.0833"
                                            stroke="currentColor"
                                            strokeWidth="1.16667"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </a>
                            )}
                            {secondaryCta && (
                                <a href={secondaryCta.href} className="button is-outline">
                                    <span className="button_text">{secondaryCta.label}</span>
                                </a>
                            )}
                        </div>

                        {/* Trust Metrics Bar */}
                        {metrics && metrics.length > 0 && (
                            <div className={`page-hero_metrics-bar ${borderless ? 'is-borderless' : ''}`.trim()}>
                                {metrics.map((item, idx) => (
                                    <div key={idx} className="page-hero_metric-item">
                                        <span className="page-hero_metric-value">{item.value}</span>
                                        <span className="page-hero_metric-label">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Custom Bottom Slot */}
                        {children && (
                            <div className="page-hero_custom-content">
                                {children}
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </section>
    );
}
