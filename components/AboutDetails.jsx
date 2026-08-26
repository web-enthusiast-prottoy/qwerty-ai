'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitText from '@/components/SplitText';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const COPY_PHASES = [
    {
        num: '01',
        tag: 'PROBLEM-FIRST APPROACH',
        heading: 'We start with the problem',
        body: 'We do not recommend AI because it is fashionable. We look for work that is repetitive, slow, inconsistent, difficult to scale or too dependent on individual knowledge.',
        isDifferentSection: true
    },
    {
        num: '02',
        tag: 'SYSTEM INTEGRATION',
        heading: 'We build, not just advise',
        body: 'A strategy only matters when it becomes a working system. We can take an opportunity from discovery and scoping through to implementation, testing, training and support.',
        isDifferentSection: true
    },
    {
        num: '03',
        tag: 'HUMAN GOVERNANCE',
        heading: 'We keep people in control',
        body: 'AI should improve judgement, not remove accountability. We design clear approval points, source checks and escalation routes around every meaningful workflow.',
        isDifferentSection: true
    },
    {
        num: '04',
        tag: 'QUANTIFIABLE METRICS',
        heading: 'We measure what changes',
        body: 'Before implementation, we agree what success looks like. That could be time saved, faster response times, improved data quality, increased capacity or better customer service.',
        isDifferentSection: true
    },
    {
        num: '05',
        tag: 'TARGET CLIENTELE',
        heading: 'Who we work with',
        body: 'Our clients are usually established organisations with 10 to 250 employees, repeated operational processes and a desire to improve performance without creating unnecessary risk. We work particularly well with professional services, recruitment, property, marketing, construction and other information-heavy businesses.',
        isDifferentSection: false
    },
    {
        num: '06',
        tag: 'UK COVERAGE',
        heading: 'Based in Maidstone. Built for the UK.',
        body: 'QwertyAI is based in Maidstone, Kent, with clients and delivery partners across the UK. Work can be delivered remotely, on-site or through a combination of both.',
        isDifferentSection: false
    },
    {
        num: '07',
        tag: 'ACTIONABLE NEXT STEP',
        heading: 'Start with clarity',
        body: 'The best first step is usually an AI Readiness Audit. It gives you a practical view of where you are, where the value is and what should happen next.',
        isDifferentSection: false,
        showButton: true
    }
];

export default function AboutDetails() {
    const pinContainerRef = useRef(null);
    const topHeadingRef = useRef(null);
    const textBlocksRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const container = pinContainerRef.current;
            const topHeading = topHeadingRef.current;
            const blocks = textBlocksRef.current.filter(Boolean);

            if (!container || blocks.length === 0) return;

            // Master scrubbed timeline with smooth reverse support
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: `+=${blocks.length * 100}%`,
                    pin: true,
                    scrub: 0.8,
                    anticipatePin: 1
                }
            });

            // Set initial state for all blocks
            blocks.forEach((block, idx) => {
                if (idx !== 0) {
                    gsap.set(block, { autoAlpha: 0 });
                } else {
                    gsap.set(block, { autoAlpha: 1 });
                    const words = block.querySelectorAll('[data-split-word]');
                    if (words.length > 0) {
                        gsap.fromTo(words,
                            { yPercent: 120, opacity: 0 },
                            { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.015, ease: 'power3.out' }
                        );
                    }
                }
            });

            // Master Top Heading: visible initially in fixed position
            if (topHeading) {
                gsap.set(topHeading, { autoAlpha: 1, y: 0 });
            }

            // Build bidirectional scrub timeline for all phases
            blocks.forEach((block, idx) => {
                const isLast = idx === blocks.length - 1;

                if (!isLast) {
                    const nextBlock = blocks[idx + 1];
                    const currentWords = block.querySelectorAll('[data-split-word]');
                    const nextWords = nextBlock.querySelectorAll('[data-split-word]');

                    // 1. Current block split words animate up & out
                    if (currentWords.length > 0) {
                        tl.fromTo(currentWords,
                            { yPercent: 0, opacity: 1 },
                            { yPercent: -120, opacity: 0, stagger: 0.01, duration: 0.5, ease: 'power2.inOut' }
                        );
                    }

                    // 2. Hide current block, show next block via autoAlpha
                    tl.fromTo(block, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2 }, '<+=0.2');
                    tl.fromTo(nextBlock, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, '<');

                    // 3. Next block split words animate up & in
                    if (nextWords.length > 0) {
                        tl.fromTo(nextWords,
                            { yPercent: 120, opacity: 0 },
                            { yPercent: 0, opacity: 1, stagger: 0.015, duration: 0.6, ease: 'power3.out' },
                            '<'
                        );
                    }
                }
            });
        }, pinContainerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="about_cinematic_stage_section" ref={pinContainerRef}>
            
            {/* Top Fixed Centered Header Banner */}
            <div className="about_stage_top_heading" ref={topHeadingRef}>
                <span className="subheadline is-signal">METHODOLOGY & GOVERNANCE</span>
                <h2 className="about_top_title">What makes us different</h2>
                <div className="about_top_line" />
            </div>

            {/* Central Pinned Cinematic Text Stage */}
            <div className="about_stage_center_container">
                {COPY_PHASES.map((phase, idx) => (
                    <div
                        key={idx}
                        ref={(el) => (textBlocksRef.current[idx] = el)}
                        className="about_stage_text_block"
                    >
                        {/* Cinematic Heading */}
                        <h3 className="about_phase_heading">
                            <SplitText mode="words">{phase.heading}</SplitText>
                        </h3>

                        {/* Cinematic Body Copy */}
                        <p className="about_phase_body">
                            <SplitText mode="words">{phase.body}</SplitText>
                        </p>

                        {/* Reusable Standard Site .button */}
                        {phase.showButton && (
                            <div className="about_phase_cta_wrapper">
                                <a href="/ai-readiness-audit" className="button">
                                    <span className="button_text">Book an AI Readiness Audit</span>
                                    <svg className="button_icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </a>
                            </div>
                        )}
                    </div>
                ))}
            </div>

        </section>
    );
}
