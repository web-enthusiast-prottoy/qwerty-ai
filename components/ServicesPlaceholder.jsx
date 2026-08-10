'use client';

import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CapabilityDiagram from '@/components/CapabilityDiagrams';

gsap.registerPlugin(ScrollTrigger);

const CAPABILITIES = [
    {
        num: '01',
        title: 'AI Strategy & Readiness',
        desc: 'Find the AI opportunities most likely to reduce costs, improve performance or create capacity across your organisation.',
        linkText: 'Explore AI strategy',
        href: '#strategy'
    },
    {
        num: '02',
        title: 'Workflow Automation',
        desc: 'Replace repetitive, disconnected processes with intelligent workflows built around the tools your teams already use.',
        linkText: 'Explore workflow automation',
        href: '#automation'
    },
    {
        num: '03',
        title: 'AI Assistants & Agents',
        desc: 'Deploy secure assistants that can research, organise, draft, respond and take approved actions across your business.',
        linkText: 'Explore AI assistants',
        href: '#assistants'
    },
    {
        num: '04',
        title: 'Knowledge Systems',
        desc: 'Turn scattered documents, policies and internal expertise into a reliable source of answers for your team.',
        linkText: 'Explore knowledge systems',
        href: '#knowledge'
    },
    {
        num: '05',
        title: 'Training & Adoption',
        desc: 'Give employees the confidence, judgement and role-specific skills they need to use AI effectively.',
        linkText: 'Explore AI training',
        href: '#training'
    },
    {
        num: '06',
        title: 'Governance & Support',
        desc: 'Put clear policies, human oversight and ongoing monitoring around every AI system you introduce.',
        linkText: 'Explore AI governance',
        href: '#governance'
    }
];

export default function ServicesPlaceholder() {
    const [activeIndex, setActiveIndex] = useState(0);
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Heading entry
            gsap.fromTo(
                '.capabilities_intro > *',
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.capabilities_intro',
                        start: 'top 85%'
                    }
                }
            );

            // Cards entry
            gsap.fromTo(
                '.capability_card',
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.capabilities_grid',
                        start: 'top 85%'
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // SVG ANIMATIONS FOR EACH CATEGORY
    const renderAnimation = (index, isMobile = false) => {
        return <CapabilityDiagram type={index} />;
    };

    return (
        <section className="section_capabilities" id="services" ref={sectionRef}>
            <div className="padding-global">
                <div className="container-large">
                    <div className="padding-section-large">
                        <div className="capabilities_intro" style={{ textAlign: 'center' }}>
                            <h2 className="capabilities_heading" style={{ textAlign: 'center' }}>
                                What we build
                            </h2>
                            <p className="hero_text" style={{ textAlign: 'center', margin: '0 auto' }}>
                                AI should make work easier, faster and more valuable. We focus on systems your team can use, understand and measure.
                            </p>
                        </div>

                        <div className="capabilities_grid">
                            {/* Left List of Capabilities */}
                            <div className="capabilities_left">
                                {CAPABILITIES.map((cap, index) => (
                                    <div
                                        key={index}
                                        className={`capability_card ${activeIndex === index ? 'is-active' : ''}`}
                                        onMouseEnter={() => setActiveIndex(index)}
                                        onClick={() => setActiveIndex(index)}
                                    >
                                        <div className="capability_header">
                                            <div className="capability_title-group">
                                                <h3 className="capability_title">{cap.title}</h3>
                                            </div>
                                            <svg
                                                className="capability_arrow"
                                                width="16"
                                                height="16"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    d="M3.33334 8H12.6667"
                                                    stroke="currentColor"
                                                    strokeWidth="1.33333"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                                <path
                                                    d="M8 3.33334L12.6667 8L8 12.6667"
                                                    stroke="currentColor"
                                                    strokeWidth="1.33333"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </div>

                                        <div className="capability_content">
                                            <p className="capability_desc">{cap.desc}</p>
                                            <a href={cap.href} className="capability_link">
                                                <span>{cap.linkText}</span>
                                                <svg
                                                    width="12"
                                                    height="12"
                                                    viewBox="0 0 12 12"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <path
                                                        d="M2.5 6H9.5"
                                                        stroke="currentColor"
                                                        strokeWidth="1.2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                    <path
                                                        d="M6 2.5L9.5 6L6 9.5"
                                                        stroke="currentColor"
                                                        strokeWidth="1.2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            </a>
                                        </div>

                                        {/* Mobile Inline Animation container */}
                                        <div className="capability_mobile-animation">
                                            {renderAnimation(index, true)}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Right Sticky Animation Panel (Desktop only) */}
                            <div className="capabilities_right">
                                <div className="animation_canvas">
                                    {CAPABILITIES.map((_, index) => (
                                        <div
                                            key={index}
                                            className={`animation_scene ${activeIndex === index ? 'is-active' : ''}`}
                                        >
                                            {renderAnimation(index, false)}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
