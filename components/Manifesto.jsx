'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function SplitText({ children, mode = 'words', className = '', as: Tag = 'span', lineClass = '' }) {
    const text = typeof children === 'string' ? children : '';

    if (mode === 'chars') {
        return (
            <Tag className={className}>
                {text.split('').map((char, i) => (
                    <span key={i} className="split-mask">
                        <span className={`split-inner ${lineClass}`} data-split-char>
                            {char === ' ' ? '\u00A0' : char}
                        </span>
                    </span>
                ))}
            </Tag>
        );
    }

    if (mode === 'words') {
        const words = text.split(/(\s+)/); // keep spaces
        return (
            <Tag className={className}>
                {words.map((word, i) => {
                    if (/^\s+$/.test(word)) {
                        return <span key={i} className="split-space">&nbsp;</span>;
                    }
                    return (
                        <span key={i} className="split-mask">
                            <span className={`split-inner ${lineClass}`} data-split-word>
                                {word}
                            </span>
                        </span>
                    );
                })}
            </Tag>
        );
    }

    return <Tag className={className}>{children}</Tag>;
}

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

            // Audience Header reveal
            const audienceHeaderWords = sectionRef.current?.querySelectorAll('[data-split-audience-header] [data-split-word]');
            if (audienceHeaderWords?.length) {
                gsap.fromTo(
                    audienceHeaderWords,
                    { yPercent: 105 },
                    {
                        yPercent: 0,
                        duration: 0.8,
                        stagger: 0.05,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: '.audience_connect_header',
                            start: 'top 80%',
                            toggleActions: 'play none none none'
                        }
                    }
                );
            }

            // Audience Link reveal
            gsap.fromTo(
                '.audience_connect_link',
                { y: 20, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.audience_connect_header',
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    }
                }
            );

            // Criteria Cards reveal (staggered fade-up)
            gsap.fromTo(
                '.criteria_card',
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.audience_criteria-grid',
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

                {/* Audience section embedded inside Manifesto to feel connected */}
                <div className="manifesto_audience_connect">
                    <div className="audience_connect_header">
                        <h3 className="audience_connect_heading" data-split-audience-header>
                            <SplitText mode="words">Built for ambitious organisations</SplitText>
                        </h3>
                        <Link href="#" className="audience_connect_link">
                            <span>See who we help</span>
                            <svg className="audience_connect_link-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M3.33333 8H12.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M8 3.33333L12.6667 8L8 12.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </Link>
                    </div>

                    <div className="audience_criteria-grid">
                        <div className="criteria_card">
                            <div className="criteria_value">10<span className="text-signal">-</span>250</div>
                            <div className="criteria_label">Employees</div>
                        </div>
                        <div className="criteria_card">
                            <div className="criteria_icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="var(--color--signal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <div className="criteria_label">Established Systems</div>
                        </div>
                        <div className="criteria_card">
                            <div className="criteria_icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16" stroke="var(--color--signal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <div className="criteria_label">Repeated Processes</div>
                        </div>
                        <div className="criteria_card">
                            <div className="criteria_icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke="var(--color--signal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <div className="criteria_label">Improve Capacity</div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Manifesto;
