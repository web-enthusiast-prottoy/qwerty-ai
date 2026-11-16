'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitText from '@/components/SplitText';

gsap.registerPlugin(ScrollTrigger);

const Manifesto = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Text split reveal for Manifesto headline
            const headingWords = sectionRef.current?.querySelectorAll('[data-split-heading] [data-split-word]');
            if (headingWords?.length) {
                gsap.fromTo(
                    headingWords,
                    { yPercent: 105 },
                    {
                        yPercent: 0,
                        duration: 0.8,
                        stagger: 0.04,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: '.manifesto_hero',
                            start: 'top 80%',
                            toggleActions: 'play none none none'
                        }
                    }
                );
            }

            // Lead text split reveal
            const leadWords = sectionRef.current?.querySelectorAll('[data-split-lead] [data-split-word]');
            if (leadWords?.length) {
                gsap.fromTo(
                    leadWords,
                    { yPercent: 105 },
                    {
                        yPercent: 0,
                        duration: 0.6,
                        stagger: 0.02,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: '.manifesto_core',
                            start: 'top 80%',
                            toggleActions: 'play none none none'
                        }
                    }
                );
            }

            // Steps reveal (staggered fade-up)
            gsap.fromTo(
                '.m_step',
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.manifesto_steps',
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    }
                }
            );

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="section_manifesto padding-global padding-section-large" ref={sectionRef}>
            <div className="container-large">
                
                {/* Manifesto Hero */}
                <div className="manifesto_hero">
                    <h2 className="heading-display manifesto_headline" data-split-heading>
                        <span className="hero_line">
                            <SplitText mode="words">Most businesses don't need more AI tools.</SplitText>
                        </span>
                        <span className="hero_line text-ash">
                            <SplitText mode="words">They need better ways of working.</SplitText>
                        </span>
                    </h2>
                </div>
                
                {/* Manifesto Core */}
                <div className="manifesto_core">
                    <div className="manifesto_lead" data-split-lead>
                        <h3 className="manifesto_lead-text">
                            <SplitText mode="words">
                                QwertyAI turns promising technology into systems people trust, use and measure.
                            </SplitText>
                        </h3>
                    </div>
                    
                    <div className="manifesto_steps">
                        <div className="m_step">
                            <span className="m_step-num">01</span>
                            <h4 className="m_step-title">Business problem first</h4>
                            <p className="m_step-desc">We start with the actual business problem, not the latest flashy platform.</p>
                        </div>
                        <div className="m_step">
                            <span className="m_step-num">02</span>
                            <h4 className="m_step-title">Smallest useful solution</h4>
                            <p className="m_step-desc">We design practical systems, test them against real work, and improve them with the users.</p>
                        </div>
                        <div className="m_step">
                            <span className="m_step-num">03</span>
                            <h4 className="m_step-title">Measurable value</h4>
                            <p className="m_step-desc">Less experimentation for its own sake. A clear route from an idea to actual ROI.</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Manifesto;
