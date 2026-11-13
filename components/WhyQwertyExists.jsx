'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitText from '@/components/SplitText';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const PILLARS = [
    {
        num: '01',
        title: 'Commercial Thinking',
        desc: 'Identifying high-impact opportunities and mapping bottom-line value before choosing platforms or writing code.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 7a4 4 0 0 0-8 0v10a2 2 0 0 1-2 2h12" stroke="var(--color--signal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6 13h9" stroke="var(--color--signal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        )
    },
    {
        num: '02',
        title: 'Process Design',
        desc: 'Structuring real operational workflows to fit your organisation, avoiding generic off-the-shelf templates.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="var(--color--signal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        )
    },
    {
        num: '03',
        title: 'System Implementation',
        desc: 'Deploying secure, production-grade AI infrastructure, autonomous agents, and enterprise integrations.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="var(--color--signal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        )
    },
    {
        num: '04',
        title: 'Team Training',
        desc: 'Equipping your employees with practical skills, confidence, and protocols to use AI effectively every day.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="var(--color--signal)" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="9" cy="7" r="4" stroke="var(--color--signal)" strokeWidth="2"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="var(--color--signal)" strokeWidth="2" strokeLinecap="round"/>
            </svg>
        )
    },
    {
        num: '05',
        title: 'Governance & Safety',
        desc: 'Enforcing strict human-in-the-loop oversight, data privacy, and compliance across all AI operations.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 11l3 3L22 4" stroke="var(--color--signal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" stroke="var(--color--signal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        )
    }
];

export default function WhyQwertyExists() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Heading text reveal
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
                            trigger: sectionRef.current,
                            start: 'top 80%',
                            toggleActions: 'play none none none'
                        }
                    }
                );
            }

            // Cards stagger reveal
            gsap.fromTo(
                '.why_animate_card',
                { y: 36, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                    stagger: 0.12,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.why_grid_container',
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    }
                }
            );

            // Banner reveal
            gsap.fromTo(
                '.why_banner',
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.why_banner',
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                }
            );

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="section_why_exists padding-global padding-section-large" ref={sectionRef} id="why-qwertyai">
            <div className="container-large">
                
                {/* ── Section Header ────────────────────────────────────────── */}
                <div className="why_header">
                    <h2 className="heading-display why_headline" data-split-heading>
                        <span className="hero_line">
                            <SplitText mode="words">Most organisations are not short of AI tools.</SplitText>
                        </span>
                        <span className="hero_line hero_line--signal">
                            <SplitText mode="words">They are short of clear priorities, reliable implementation and practical support.</SplitText>
                        </span>
                    </h2>

                    <p className="why_intro_text">
                        New platforms appear every week. Employees are experimenting without consistent guidance. Leaders know AI matters, but often lack the time or internal expertise to decide where it belongs.
                    </p>
                </div>

                {/* ── Visual Problem vs Solution Bridge ────────────────────── */}
                <div className="why_grid_container">
                    <div className="why_problem_solution_grid">
                        
                        {/* The Industry Reality */}
                        <div className="why_card why_animate_card why_problem_card">
                            <div className="why_card_tag is-ash">THE COMMON REALITY</div>
                            <h3 className="why_card_title">The Noise of AI Hype</h3>
                            <ul className="why_friction_list">
                                <li className="why_friction_item">
                                    <span className="why_friction_icon">✕</span>
                                    <div>
                                        <strong>Rapid Tool Overwhelm:</strong>
                                        <p>Dozens of new AI software platforms emerging weekly creates analysis paralysis.</p>
                                    </div>
                                </li>
                                <li className="why_friction_item">
                                    <span className="why_friction_icon">✕</span>
                                    <div>
                                        <strong>Unguided Employee Tests:</strong>
                                        <p>Staff trying ad-hoc prompt tools without enterprise security or governance.</p>
                                    </div>
                                </li>
                                <li className="why_friction_item">
                                    <span className="why_friction_icon">✕</span>
                                    <div>
                                        <strong>Leadership Bandwidth Gap:</strong>
                                        <p>Executives knowing AI is critical but lacking internal capacity to validate ROI.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* The QwertyAI Bridge */}
                        <div className="why_card why_animate_card why_solution_card">
                            <div className="why_card_tag is-signal">THE QWERTYAI APPROACH</div>
                            <h3 className="why_card_title">Closing The Implementation Gap</h3>
                            <p className="why_solution_desc">
                                We cut through the distraction to deliver high-priority, secure, and practical AI systems designed specifically around your operational model.
                            </p>

                            {/* Clean Professional SVG Process Flow Animation */}
                            <div className="why_diagram_box">
                                <svg className="why_svg" viewBox="0 0 440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    {/* Base dashed pipeline tracks */}
                                    <line x1="70" y1="60" x2="200" y2="60" stroke="var(--color--border)" strokeWidth="2" strokeDasharray="4 4" />
                                    <line x1="250" y1="60" x2="370" y2="60" stroke="var(--color--border)" strokeWidth="2" strokeDasharray="4 4" />

                                    {/* Hardware-accelerated CSS animated overlay pulses */}
                                    <line x1="70" y1="60" x2="200" y2="60" stroke="var(--color--signal)" strokeWidth="2" strokeDasharray="12 28" className="svg_pulse_line" />
                                    <line x1="250" y1="60" x2="370" y2="60" stroke="var(--color--signal)" strokeWidth="2" strokeDasharray="12 28" className="svg_pulse_line_delay" />

                                    {/* Node 1: Input (Business Reality) */}
                                    <g transform="translate(30, 40)">
                                        <rect width="40" height="40" fill="var(--color--surface)" stroke="var(--color--ash)" strokeWidth="1.5" />
                                        <path d="M14 20h12M20 14v12" stroke="var(--color--bone)" strokeWidth="2" strokeLinecap="round" />
                                    </g>

                                    {/* Node 2: Central QwertyAI Core Engine */}
                                    <g transform="translate(200, 35)">
                                        <rect width="50" height="50" fill="var(--color--obsidian)" stroke="var(--color--signal)" strokeWidth="2" />
                                        <circle cx="25" cy="25" r="14" stroke="var(--color--signal)" strokeWidth="1.5" strokeDasharray="6 4" className="svg_core_spin" />
                                        <circle cx="25" cy="25" r="5" fill="var(--color--signal)" className="svg_core_dot" />
                                    </g>

                                    {/* Node 3: Output (Commercial ROI) */}
                                    <g transform="translate(370, 40)">
                                        <rect width="40" height="40" fill="rgba(55, 226, 132, 0.05)" stroke="var(--color--signal)" strokeWidth="1.5" />
                                        <path d="M12 26l6-6 4 4 10-10" stroke="var(--color--signal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </g>
                                </svg>
                            </div>
                        </div>

                    </div>

                    {/* ── 5 Core Pillars Grid ─────────────────────────────────── */}
                    <div className="why_pillars_section">
                        <div className="why_pillars_intro">
                            <h3 className="why_pillars_heading">We Combine 5 Essential Disciplines</h3>
                            <p className="why_pillars_sub">
                                True AI adoption requires more than writing code — it demands end-to-end integration across strategy, process, engineering, skills, and governance.
                            </p>
                        </div>

                        <div className="why_pillars_grid">
                            {PILLARS.map((pillar, idx) => (
                                <div key={idx} className="why_pillar_card why_animate_card">
                                    <div className="why_pillar_top">
                                        <span className="why_pillar_num">{pillar.num}</span>
                                        <div className="why_pillar_icon_wrapper">{pillar.icon}</div>
                                    </div>
                                    <h4 className="why_pillar_title">{pillar.title}</h4>
                                    <p className="why_pillar_desc">{pillar.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── Closing Philosophy Hero Banner ──────────────────────── */}
                    <div className="why_banner">
                        <div className="why_banner_content">
                            <div className="why_banner_quote_mark">“</div>
                            <h3 className="why_banner_text">
                                The result is AI that fits the organisation, rather than forcing the organisation to fit the technology.
                            </h3>
                            <div className="why_banner_accent_line">
                                <div className="why_banner_accent_glow" />
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
