'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitText from '@/components/SplitText';
import ParticleField from '@/components/ParticleField';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export default function ContactHero() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Check if user prefers reduced motion
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (prefersReducedMotion) {
                gsap.set('[data-split-heading] [data-split-word], [data-split-sublead] [data-split-word], .contact-hero_body-line', {
                    opacity: 1,
                    y: 0,
                    yPercent: 0
                });
                return;
            }

            const heroTl = gsap.timeline({
                defaults: { ease: 'power3.out' },
                delay: 0.15
            });

            // Heading word-by-word reveal
            const headingWords = sectionRef.current?.querySelectorAll('[data-split-heading] [data-split-word]');
            if (headingWords?.length) {
                heroTl.fromTo(
                    headingWords,
                    { yPercent: 105, opacity: 0 },
                    { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.04, ease: 'power4.out' }
                );
            }

            // Sub-headline standout lead reveal
            const subleadWords = sectionRef.current?.querySelectorAll('[data-split-sublead] [data-split-word]');
            if (subleadWords?.length) {
                heroTl.fromTo(
                    subleadWords,
                    { yPercent: 105, opacity: 0 },
                    { yPercent: 0, opacity: 1, duration: 0.65, stagger: 0.03, ease: 'power3.out' },
                    '-=0.45'
                );
            }

            // Body paragraphs fade & slide up smoothly
            const bodyLines = sectionRef.current?.querySelectorAll('.contact-hero_body-line');
            if (bodyLines?.length) {
                heroTl.fromTo(
                    bodyLines,
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out' },
                    '-=0.35'
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            className="section_contact-hero"
            ref={sectionRef}
            aria-labelledby="contact-hero-title"
        >
            <ParticleField density={45} />

            <div className="padding-global contact-hero_content-wrapper">
                <div className="container-medium">
                    <div className="contact-hero_container">
                        
                        {/* Primary Headline */}
                        <h1
                            id="contact-hero-title"
                            className="contact-hero_heading"
                            data-split-heading
                        >
                            <span className="contact-hero_heading-line">
                                <SplitText mode="words">Tell us what is</SplitText>
                            </span>
                            <span className="contact-hero_heading-line contact-hero_heading-line--accent">
                                <SplitText mode="words">slowing the business down</SplitText>
                            </span>
                        </h1>

                        {/* Standout Sub-Headline Lead */}
                        <div className="contact-hero_sublead-wrapper">
                            <p className="contact-hero_sublead" data-split-sublead>
                                <SplitText mode="words">You do not need a finished AI brief.</SplitText>
                            </p>
                        </div>

                        {/* Narrative Body Copy */}
                        <div className="contact-hero_body-wrapper">
                            <p className="contact-hero_body-line">
                                Start with the process that takes too long, the information nobody can find, the customer response that keeps getting delayed or the work your team repeats every week.
                            </p>
                            <p className="contact-hero_body-line contact-hero_body-line--highlight">
                                We will help you work out whether AI is the right answer and what a sensible next step looks like.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
