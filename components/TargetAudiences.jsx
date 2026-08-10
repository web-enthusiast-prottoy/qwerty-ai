'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AUDIENCES = [
    {
        id: 'operations',
        title: 'Operations Leaders',
        summary: 'Eliminate manual friction across document intake, inventory routing, and CRM updates with autonomous agent pipelines.',
        tags: ['Document Intake', 'CRM Automation', 'Human Oversight']
    },
    {
        id: 'engineering',
        title: 'Product & Engineering Teams',
        summary: 'Embed multi-model fallback gateways, vector graph databases, and custom agents directly into existing codebases.',
        tags: ['Multi-LLM Gateway', 'Vector RAG', 'Sub-500ms SLAs']
    },
    {
        id: 'regulated',
        title: 'Regulated & Security-First',
        summary: 'Deploy private cloud models with in-flight PII scrubbing, zero telemetry retention, and complete SOC 2 compliance.',
        tags: ['Private Cloud', 'PII Scrubbing', 'SOC 2 Compliant']
    },
    {
        id: 'executives',
        title: 'Founders & Executive Boards',
        summary: 'Cut through AI hype with clear unit economics, 14–28 day rapid production timelines, and measurable operational leverage.',
        tags: ['Fast-Path Launch', 'Unit Economics', 'Measurable ROI']
    }
];

export default function TargetAudiences() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.audience_card',
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.audiences_grid',
                        start: 'top 85%'
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="section_audiences_target padding-global" id="audiences" ref={sectionRef}>
            <div className="container-large padding-section-medium">
                {/* Standard Website Heading Section */}
                <div className="audiences_header">
                    <div className="subheadline is-signal">WHO WE HELP</div>
                    <h2 className="audiences_header_title">Architected for High-Stakes Teams.</h2>
                    <p className="hero_text is-left-aligned audiences_header_text">
                        We partner with ambitious leaders, regulated institutions, product engineering teams, and fast-growing operations to deploy production-grade AI systems.
                    </p>
                </div>

                {/* 2x2 Grid with Clean Outcome Chips & Subtle Hover Arrow */}
                <div className="audiences_grid">
                    {AUDIENCES.map((aud) => (
                        <div key={aud.id} className="audience_card">
                            <div>
                                <h3 className="audience_card_title">
                                    {aud.title}
                                </h3>
                                <p className="audience_card_summary">
                                    {aud.summary}
                                </p>
                                
                                <div className="audience_card_tags">
                                    {aud.tags.map((tag, idx) => (
                                        <span key={idx} className="audience_card_tag">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
