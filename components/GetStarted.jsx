'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function GetStarted() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Heading reveal
            gsap.fromTo(
                '.getstarted_intro > *',
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.getstarted_intro',
                        start: 'top 85%'
                    }
                }
            );

            // Cards staggered reveal
            gsap.fromTo(
                '.getstarted_card',
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.getstarted_grid',
                        start: 'top 85%'
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="section_getstarted" id="get-started" ref={sectionRef}>
            <div className="padding-global">
                <div className="container-large">
                    <div className="padding-section-large">
                        
                        {/* Section Header */}
                        <div className="getstarted_intro">
                            <h2 className="getstarted_heading">
                                Three ways to get started
                            </h2>
                        </div>

                        {/* Cards Grid */}
                        <div className="getstarted_grid">
                            
                            {/* Card 1: Discover */}
                            <div className="getstarted_card">
                                <div className="getstarted_visual">
                                    <svg className="w-full h-full" viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
                                        {/* Concentric Radar Rings */}
                                        <circle cx="200" cy="120" r="100" stroke="#7a7a8a" strokeWidth="1" opacity="0.15" strokeDasharray="3 3" />
                                        <circle cx="200" cy="120" r="75" stroke="#7a7a8a" strokeWidth="1" opacity="0.2" />
                                        <circle cx="200" cy="120" r="50" stroke="#7a7a8a" strokeWidth="1" opacity="0.15" strokeDasharray="3 3" />
                                        <circle cx="200" cy="120" r="25" stroke="#7a7a8a" strokeWidth="1" opacity="0.2" />

                                        {/* Sweeping Radar Scanner */}
                                        <g className="animate-radar">
                                            <line x1="200" y1="120" x2="200" y2="20" stroke="var(--color--signal)" strokeWidth="2" opacity="0.9" />
                                            <path d="M200 20 A 100 100 0 0 1 270.7 49.3 L200 120 Z" fill="url(#radar-gradient)" opacity="0.2" />
                                        </g>

                                        {/* Blinking Targets with Shadow for Readability */}
                                        <g className="animate-blink" style={{ animationDelay: '0.2s' }}>
                                            <circle cx="110" cy="80" r="5" fill="var(--color--signal)" />
                                            <circle cx="110" cy="80" r="12" stroke="var(--color--signal)" strokeWidth="1.5" opacity="0.4">
                                                <animate attributeName="r" values="5;14;5" dur="2s" repeatCount="indefinite" />
                                            </circle>
                                            <text x="110" y="62" fill="var(--color--bone)" fontFamily="var(--font--family-mono), monospace" fontSize="10" fontWeight="bold" textAnchor="middle">DATA_CAP</text>
                                        </g>

                                        <g className="animate-blink" style={{ animationDelay: '0.8s' }}>
                                            <circle cx="290" cy="160" r="5" fill="var(--color--signal)" />
                                            <circle cx="290" cy="160" r="12" stroke="var(--color--signal)" strokeWidth="1.5" opacity="0.4">
                                                <animate attributeName="r" values="5;14;5" dur="2.5s" repeatCount="indefinite" />
                                            </circle>
                                            <text x="290" y="142" fill="var(--color--bone)" fontFamily="var(--font--family-mono), monospace" fontSize="10" fontWeight="bold" textAnchor="middle">PROC_GAP</text>
                                        </g>

                                        <g className="animate-blink" style={{ animationDelay: '1.4s' }}>
                                            <circle cx="250" cy="70" r="4" fill="#f0ede8" />
                                            <text x="250" y="52" fill="var(--color--bone)" fontFamily="var(--font--family-mono), monospace" fontSize="10" fontWeight="bold" textAnchor="middle">SYS_RDY</text>
                                        </g>

                                        {/* Center Point */}
                                        <circle cx="200" cy="120" r="3" fill="var(--color--signal)" />

                                        {/* Gradient Definition */}
                                        <defs>
                                            <linearGradient id="radar-gradient" x1="200" y1="120" x2="270.7" y2="49.3" gradientUnits="userSpaceOnUse">
                                                <stop offset="0%" stopColor="var(--color--signal)" stopOpacity="0.05" />
                                                <stop offset="100%" stopColor="var(--color--signal)" stopOpacity="0.9" />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                </div>
                                
                                <div className="getstarted_body">
                                    <span className="getstarted_eyebrow">01. Discover</span>
                                    <h3 className="getstarted_card-title">AI Readiness Audit</h3>
                                    <p className="getstarted_card-desc">
                                        We assess your processes, systems, data and team capability, then identify the opportunities with the strongest commercial potential.
                                    </p>

                                    <div className="getstarted_list-container">
                                        <span className="getstarted_list-header">You receive:</span>
                                        <div className="getstarted_list">
                                            {[
                                                'A readiness score',
                                                'A prioritised opportunity map',
                                                'A risk and governance review',
                                                'A 90-day roadmap',
                                                'An indicative business case'
                                            ].map((item, idx) => (
                                                <div key={idx} className="getstarted_list-item">
                                                    <svg className="getstarted_list-icon" width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M2.5 5H7.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                                                        <path d="M5 2.5L7.5 5L5 7.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                                                    </svg>
                                                    <span>{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <a href="/ai-readiness-audit" className="button is-smaller">
                                        <span className="button_text">Book an AI Readiness Audit</span>
                                        <svg className="button_icon" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                            <path d="M2.5 6H9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                                            <path d="M6 2.5L9.5 6L6 9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </a>
                                </div>
                            </div>

                            {/* Card 2: Build */}
                            <div className="getstarted_card">
                                <div className="getstarted_visual">
                                    <svg className="w-full h-full" viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
                                        {/* Node Paths */}
                                        <path d="M70 120 L200 50 M70 120 L200 190 M200 50 L330 120 M200 190 L330 120" stroke="#7a7a8a" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
                                        <path d="M200 50 L200 190" stroke="#7a7a8a" strokeWidth="1.5" opacity="0.2" strokeDasharray="3 3" />

                                        {/* Pulsing signal flows */}
                                        <path d="M70 120 L200 50 L330 120" stroke="var(--color--signal)" strokeWidth="2" strokeDasharray="6 8" className="animate-pulse-dash" />
                                        <path d="M70 120 L200 190 L330 120" stroke="var(--color--signal)" strokeWidth="2" strokeDasharray="6 8" className="animate-pulse-dash" style={{ animationDelay: '1s' }} />

                                        {/* Source Node */}
                                        <g transform="translate(40, 100)">
                                            <rect width="60" height="40" fill="#111116" stroke="var(--color--ash)" strokeWidth="1.5" />
                                            <text x="30" y="24" fill="var(--color--bone)" fontFamily="var(--font--family-mono), monospace" fontSize="10" fontWeight="bold" textAnchor="middle">INPUT</text>
                                            <circle cx="30" cy="5" r="2.5" fill="var(--color--signal)" />
                                        </g>

                                        {/* Top Processor Node */}
                                        <g transform="translate(170, 30)">
                                            <rect width="60" height="40" fill="#111116" stroke="var(--color--signal)" strokeWidth="1.5" />
                                            <text x="30" y="24" fill="var(--color--signal)" fontFamily="var(--font--family-mono), monospace" fontSize="10" fontWeight="bold" textAnchor="middle">AI_ENG</text>
                                            <circle cx="30" cy="5" r="2.5" fill="var(--color--signal)">
                                                <animate attributeName="opacity" values="0.3;1;0.3" dur="1s" repeatCount="indefinite" />
                                            </circle>
                                        </g>

                                        {/* Bottom Security Node */}
                                        <g transform="translate(170, 170)">
                                            <rect width="60" height="40" fill="#111116" stroke="var(--color--ash)" strokeWidth="1.5" />
                                            <text x="30" y="24" fill="var(--color--bone)" fontFamily="var(--font--family-mono), monospace" fontSize="10" fontWeight="bold" textAnchor="middle">GUARD</text>
                                            <circle cx="30" cy="5" r="2.5" fill="#7a7a8a" />
                                        </g>

                                        {/* Target Output Node */}
                                        <g transform="translate(300, 100)">
                                            <rect width="60" height="40" fill="#111116" stroke="var(--color--ash)" strokeWidth="1.5" />
                                            <text x="30" y="24" fill="var(--color--bone)" fontFamily="var(--font--family-mono), monospace" fontSize="10" fontWeight="bold" textAnchor="middle">SYSTEM</text>
                                            <circle cx="30" cy="5" r="2.5" fill="var(--color--signal)" />
                                        </g>
                                    </svg>
                                </div>
                                
                                <div className="getstarted_body">
                                    <span className="getstarted_eyebrow">02. Build</span>
                                    <h3 className="getstarted_card-title">AI Implementation</h3>
                                    <p className="getstarted_card-desc">
                                        We design, integrate and test practical AI systems around your organisation, with security, documentation and human approval built in.
                                    </p>

                                    <div className="getstarted_list-container">
                                        <span className="getstarted_list-header">Typical work includes:</span>
                                        <div className="getstarted_list">
                                            {[
                                                'Workflow automation',
                                                'AI assistants and agents',
                                                'Internal knowledge systems',
                                                'CRM and platform integrations',
                                                'Testing and performance measurement'
                                            ].map((item, idx) => (
                                                <div key={idx} className="getstarted_list-item">
                                                    <svg className="getstarted_list-icon" width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M2.5 5H7.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                                                        <path d="M5 2.5L7.5 5L5 7.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                                                    </svg>
                                                    <span>{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <a href="#services" className="button is-outline is-smaller">
                                        <span className="button_text">Explore AI implementation</span>
                                    </a>
                                </div>
                            </div>

                            {/* Card 3: Embed */}
                            <div className="getstarted_card">
                                <div className="getstarted_visual">
                                    <svg className="w-full h-full" viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
                                        {/* Central Core */}
                                        <g transform="translate(165, 85)">
                                            <rect width="70" height="70" fill="#111116" stroke="var(--color--signal)" strokeWidth="1.5" />
                                            <polygon points="35,16 39,26 49,30 39,34 35,44 31,34 21,30 31,26" fill="var(--color--signal)">
                                                <animateTransform attributeName="transform" type="rotate" from="0 35 30" to="360 35 30" dur="8s" repeatCount="indefinite" />
                                            </polygon>
                                            <text x="35" y="58" fill="var(--color--signal)" fontFamily="var(--font--family-mono), monospace" fontSize="9" fontWeight="bold" textAnchor="middle">ADOPT_CORE</text>
                                        </g>

                                        {/* Clockwise Orbit Ring */}
                                        <g className="animate-spin-cw">
                                            <circle cx="200" cy="120" r="65" stroke="var(--color--ash)" strokeWidth="1" strokeDasharray="6 6" opacity="0.4" />
                                            <circle cx="200" cy="55" r="4" fill="#f0ede8" />
                                            <circle cx="200" cy="185" r="4" fill="#f0ede8" />
                                        </g>

                                        {/* Counter-Clockwise Orbit Ring */}
                                        <g className="animate-spin-ccw">
                                            <circle cx="200" cy="120" r="95" stroke="var(--color--signal)" strokeWidth="1" strokeDasharray="3 5" opacity="0.6" />
                                            <circle cx="105" cy="120" r="3.5" fill="var(--color--signal)" />
                                            <circle cx="295" cy="120" r="3.5" fill="var(--color--signal)" />
                                        </g>
                                    </svg>
                                </div>
                                
                                <div className="getstarted_body">
                                    <span className="getstarted_eyebrow">03. Embed</span>
                                    <h3 className="getstarted_card-title">Training & Managed Support</h3>
                                    <p className="getstarted_card-desc">
                                        We help your teams adopt AI properly, establish governance and continuously improve the systems already in place.
                                    </p>

                                    <div className="getstarted_list-container">
                                        <span className="getstarted_list-header">Typical support includes:</span>
                                        <div className="getstarted_list">
                                            {[
                                                'Leadership and team training',
                                                'AI policies and approved-use guidance',
                                                'Monthly optimisation',
                                                'Usage and performance reviews',
                                                'Ongoing advisory support'
                                            ].map((item, idx) => (
                                                <div key={idx} className="getstarted_list-item">
                                                    <svg className="getstarted_list-icon" width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M2.5 5H7.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                                                        <path d="M5 2.5L7.5 5L5 7.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                                                    </svg>
                                                    <span>{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <a href="#training" className="button is-outline is-smaller">
                                        <span className="button_text">Explore managed AI support</span>
                                    </a>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
