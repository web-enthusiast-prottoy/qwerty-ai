'use client';

import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const FAQ_ITEMS = [
    {
        id: 'faq-1',
        question: 'How long does a custom AI agent deployment typically take from audit to production?',
        answer: 'Most client deployments launch into production within 14 to 28 days. We begin with a 3 to 5 day audit to map high-ROI workflows, followed by 7 to 14 days of agent engineering and API integration, concluding with a 3 to 7 day validation phase with team training and safety guardrails.'
    },
    {
        id: 'faq-2',
        question: 'How do you ensure enterprise data privacy, IP protection, and SOC2/GDPR compliance?',
        answer: 'We deploy systems using Zero Data Retention (ZDR) architecture and private enterprise LLM endpoints. Your proprietary data, customer records, and codebase are never used for public model training. All vector stores and agent memory rely on AES-256 encryption at rest and TLS 1.3 in transit with strict role-based access control.'
    },
    {
        id: 'faq-3',
        question: 'What is the role of human-in-the-loop (HITL) oversight in your autonomous systems?',
        answer: 'Autonomous does not mean unsupervised. Every system features configurable confidence thresholds and approval triggers. High-stakes actions—such as customer refunds, sensitive email dispatches, financial approvals, or database mutations—require explicit human sign-off via Slack, Teams, or your custom dashboard before execution.'
    },
    {
        id: 'faq-4',
        question: 'Can qwertyAI integrate with our existing tech stack (Salesforce, HubSpot, Snowflake, Slack, PostgreSQL)?',
        answer: 'Yes. We build custom API connectors, webhooks, and Model Context Protocol (MCP) tool servers tailored to your infrastructure. Whether you rely on legacy SQL databases, REST endpoints, or cloud SaaS platforms, our agents read and write structured data securely without requiring expensive codebase refactoring.'
    },
    {
        id: 'faq-5',
        question: 'How do you measure operational ROI and performance post-deployment?',
        answer: 'Prior to deployment, we establish quantitative baseline metrics such as average response time, manual hours spent per process, and lead qualification speed. Post-launch, our embedded analytics dashboard tracks reclaimed capacity, token efficiency, human intervention rates, and error frequencies, targeting a 3x to 5x ROI within 90 days.'
    },
    {
        id: 'faq-6',
        question: 'What happens if our internal workflows change or custom APIs update in the future?',
        answer: 'All projects include a 30-day post-launch optimization window and modular architecture. Updating prompt templates, agent tools, or API schemas requires zero system downtime. We also offer ongoing Enterprise Managed Services to fine-tune models and expand agent capabilities as your business grows.'
    }
];

export default function FAQAccordion() {
    const [openItem, setOpenItem] = useState('faq-1');

    const sectionRef = useRef(null);
    const listRef = useRef(null);

    // GSAP ScrollTrigger Entry Animation
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.faq_header',
                { y: 25, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 82%'
                    }
                }
            );

            gsap.fromTo(
                '.faq_accordion_item',
                { y: 25, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.08,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: listRef.current,
                        start: 'top 82%'
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const toggleAccordion = (id) => {
        setOpenItem((prev) => (prev === id ? null : id));
    };

    return (
        <section ref={sectionRef} className="faq_section" id="faq">
            <div className="padding-global">
                <div className="container-large">
                    <div className="padding-section-large">
                        {/* Minimalist Section Header */}
                        <div className="faq_header">
                            <div className="faq_eyebrow">FREQUENTLY ASKED QUESTIONS</div>
                            <h2 className="faq_title">
                                Everything you need to know.
                            </h2>
                            <p className="faq_subtitle">
                                Concise answers regarding security, deployment timelines, human oversight, and stack integration.
                            </p>
                        </div>

                        {/* Minimal Accordion List */}
                        <div ref={listRef} className="faq_accordion_list">
                            {FAQ_ITEMS.map((item) => {
                                const isOpen = openItem === item.id;
                                const contentId = `faq-content-${item.id}`;
                                const buttonId = `faq-btn-${item.id}`;

                                return (
                                    <div
                                        key={item.id}
                                        className={`faq_accordion_item ${isOpen ? 'is-open' : ''}`}
                                    >
                                        <button
                                            id={buttonId}
                                            type="button"
                                            className="faq_accordion_trigger"
                                            aria-expanded={isOpen}
                                            aria-controls={contentId}
                                            onClick={() => toggleAccordion(item.id)}
                                        >
                                            <h3 className="faq_question">{item.question}</h3>
                                            <div className="faq_icon_box" aria-hidden="true">
                                                <svg
                                                    className={`faq_toggle_icon ${isOpen ? 'is-rotated' : ''}`}
                                                    width="16"
                                                    height="16"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <line x1="12" y1="5" x2="12" y2="19" />
                                                    <line x1="5" y1="12" x2="19" y2="12" />
                                                </svg>
                                            </div>
                                        </button>

                                        <div
                                            id={contentId}
                                            role="region"
                                            aria-labelledby={buttonId}
                                            className={`faq_accordion_panel ${isOpen ? 'is-expanded' : ''}`}
                                        >
                                            <div className="faq_panel_content">
                                                <p className="faq_answer">{item.answer}</p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Minimal Escalation Footer Link */}
                        <div className="faq_minimal_footer">
                            <span className="faq_footer_text">Have a custom requirement?</span>
                            <a href="/ai-readiness-audit" className="faq_footer_link">
                                <span>Book an AI Readiness Audit</span>
                                <svg
                                    width="12"
                                    height="12"
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M2.91666 7H11.0833"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M7 2.91666L11.0833 7L7 11.0833"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
