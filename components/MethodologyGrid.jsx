'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export default function MethodologyGrid() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.methodology-step-card',
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.methodology-grid',
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const steps = [
        {
            title: "Business problem first",
            desc: "We start with the actual business problem, not the latest flashy platform. Deep discovery ensures we solve the right challenge.",
            svg: (
                <svg width="80" height="40" viewBox="0 0 80 40" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                    <rect x="25" y="10" width="30" height="20" rx="2" stroke="var(--color--ash)" strokeWidth="1.5" />
                    <circle cx="40" cy="20" r="12" stroke="var(--color--signal)" strokeWidth="1.5" />
                    <path d="M48 28L54 34" stroke="var(--color--signal)" strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="40" cy="20" r="3" fill="var(--color--signal)">
                        <animate attributeName="opacity" values="0.2; 1; 0.2" dur="2s" repeatCount="indefinite" />
                    </circle>
                </svg>
            )
        },
        {
            title: "Smallest useful solution",
            desc: "We design practical systems, test them against real work, and improve them continuously with actual end-users.",
            svg: (
                <svg width="80" height="40" viewBox="0 0 80 40" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                    <rect x="30" y="24" width="20" height="6" rx="1" fill="var(--color--surface)" stroke="var(--color--border)" strokeWidth="1.5" />
                    <rect x="34" y="16" width="12" height="6" rx="1" fill="var(--color--surface)" stroke="var(--color--border)" strokeWidth="1.5" />
                    <rect x="38" y="8" width="4" height="6" rx="1" fill="var(--color--signal)" />
                    <circle cx="40" cy="11" r="1.5" fill="var(--color--obsidian)" />
                    <path d="M40 8V2" stroke="var(--color--signal)" strokeWidth="1" strokeDasharray="2 2" opacity="0.5">
                        <animate attributeName="stroke-dashoffset" values="4;0" dur="1s" repeatCount="indefinite" />
                    </path>
                </svg>
            )
        },
        {
            title: "Measurable value",
            desc: "Less experimentation for its own sake. We plot a clear route from an initial concept to actual, measurable ROI.",
            svg: (
                <svg width="80" height="40" viewBox="0 0 80 40" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                    <line x1="20" y1="32" x2="60" y2="32" stroke="var(--color--border)" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M22 28L32 18L42 22L56 8" stroke="var(--color--ash)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M22 28L32 18L42 22L56 8" stroke="var(--color--signal)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="60" strokeDashoffset="60">
                        <animate attributeName="stroke-dashoffset" values="60; 0; 0" keyTimes="0; 0.6; 1" dur="2.5s" repeatCount="indefinite" />
                    </path>
                    <circle cx="56" cy="8" r="3" fill="var(--color--surface)" stroke="var(--color--signal)" strokeWidth="1.5" />
                </svg>
            )
        }
    ];

    return (
        <section className="section_methodology padding-global" style={{ paddingTop: 'var(--space--64)', paddingBottom: 'var(--space--64)' }} ref={sectionRef}>
            <div className="container-large">
                <div style={{ maxWidth: 'var(--container--medium)', marginBottom: 'var(--space--48)' }}>
                    <div className="subheadline is-signal">OUR METHODOLOGY</div>
                    <h2 style={{ marginTop: 'var(--space--16)' }}>How we operate.</h2>
                    <p className="hero_text is-left-aligned" style={{ marginTop: 'var(--space--24)', color: 'var(--color--ash)' }}>
                        We turn promising technology into systems people trust, use and measure.
                    </p>
                </div>
                
                <div className="methodology-grid" style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                    gap: 'var(--space--24)',
                    position: 'relative',
                    zIndex: 2
                }}>
                    {steps.map((step, idx) => (
                        <div 
                            key={idx} 
                            className="methodology-step-card process-step-card" 
                            style={{ 
                                minWidth: 0,
                                transition: 'border-color 0.3s ease, transform 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = 'var(--color--ash)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = 'var(--color--border)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <div className="process-card-header">
                                <div className="process-svg-wrapper">
                                    {step.svg}
                                </div>
                            </div>
                            <h3 className="process-step-title" style={{ textWrap: 'balance' }}>{step.title}</h3>
                            <p className="process-step-desc" style={{ color: 'var(--color--ash)' }}>{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
