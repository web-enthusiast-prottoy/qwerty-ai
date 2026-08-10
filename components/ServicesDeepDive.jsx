'use client';
import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CapabilityDiagram from '@/components/CapabilityDiagrams';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const CAPABILITIES = [
    {
        id: 'strategy',
        pill: 'Strategy & Architecture',
        title: 'Strategic AI Roadmap & Readiness Audit',
        tagline: 'Audit operational drag, identify high-ROI AI opportunities, and define a risk-mitigated technical blueprint.',
        highlights: [
            'Operational bottleneck & ROI mapping',
            'Data pipeline & infrastructure audit',
            '90-day production execution roadmap'
        ],
        stack: ['Python', 'OpenTelemetry', 'Architecture'],
        metrics: [
            { value: '100%', label: 'Audit Accuracy' },
            { value: '14 Days', label: 'Roadmap Delivery' }
        ],
        diagram: 'strategy'
    },
    {
        id: 'automation',
        pill: 'Process Automation',
        title: 'Intelligent Workflow & Process Automation',
        tagline: 'Replace fragmented processes with event-driven, fault-tolerant pipelines that run autonomously.',
        highlights: [
            'End-to-end automated API pipelines',
            'Self-healing exception & error handlers',
            'Legacy ERP, CRM & Webhook connectors'
        ],
        stack: ['Temporal.io', 'FastAPI', 'Redis', 'Node.js'],
        metrics: [
            { value: '-85%', label: 'Manual Effort' },
            { value: '99.99%', label: 'Uptime SLA' }
        ],
        diagram: 'automation'
    },
    {
        id: 'agents',
        pill: 'Autonomous Agents',
        title: 'Autonomous AI Agents & Multi-Agent Swarms',
        tagline: 'Deploy goal-driven AI agents with domain reasoning, custom tool execution, and multi-agent coordination.',
        highlights: [
            'Role-based autonomous agent personas',
            'Secure sandbox tool execution engines',
            'Persistent state & multi-agent swarms'
        ],
        stack: ['LangChain', 'AutoGen', 'CrewAI', 'Python'],
        metrics: [
            { value: '99.4%', label: 'Execution Rate' },
            { value: '24/7', label: 'Autonomy' }
        ],
        diagram: 'agents'
    },
    {
        id: 'knowledge',
        pill: 'Knowledge Graphs',
        title: 'Enterprise Knowledge Systems & Hybrid RAG',
        tagline: 'Convert static documentation, code repos, and communications into hallucination-resistant knowledge bases.',
        highlights: [
            'Dense + Sparse neural hybrid search engine',
            'Automated document ingestion & chunking',
            'Strict source attribution & citation tracking'
        ],
        stack: ['pgvector', 'Pinecone', 'LlamaIndex', 'Cohere'],
        metrics: [
            { value: '99.8%', label: 'Retrieval Precision' },
            { value: '<100ms', label: 'Query Latency' }
        ],
        diagram: 'knowledge'
    },
    {
        id: 'enablement',
        pill: 'Workforce Enablement',
        title: 'Workforce Training & AI Adoption Playbooks',
        tagline: 'Equip teams with role-specific AI workflows, prompt libraries, and governance playbooks to boost daily output.',
        highlights: [
            'Departmental AI workflow playbooks',
            'Executive alignment & prompt libraries',
            'Continuous skills analytics & benchmarking'
        ],
        stack: ['Interactive Playgrounds', 'Custom LMS', 'Benchmarking'],
        metrics: [
            { value: '4.2x', label: 'Team Velocity' },
            { value: '92%', label: 'Adoption Rate' }
        ],
        diagram: 'enablement'
    },
    {
        id: 'governance',
        pill: 'Security & Governance',
        title: 'Governance, Safety Guardrails & Audit Logs',
        tagline: 'Protect enterprise data with deterministic guardrails, real-time PII sanitization, and compliance audit logs.',
        highlights: [
            'Deterministic input & output guardrails',
            'Automated PII masking & data privacy',
            'Tamper-proof SOC2 audit trail logging'
        ],
        stack: ['Guardrails AI', 'NeMo', 'AWS KMS', 'OpenTelemetry'],
        metrics: [
            { value: '100%', label: 'SOC2 Ready' },
            { value: '<12ms', label: 'Overhead' }
        ],
        diagram: 'governance'
    }
];

export default function ServicesDeepDive() {
    const [activeIndex, setActiveIndex] = useState(0);
    const sectionRef = useRef(null);
    const contentRef = useRef(null);

    const activeCap = CAPABILITIES[activeIndex];

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.deepdive_header',
                { y: 24, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 85%'
                    }
                }
            );

            gsap.fromTo(
                '.deepdive_tabs',
                { y: 16, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.5,
                    delay: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 85%'
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleTabChange = (index) => {
        if (index === activeIndex) return;

        if (contentRef.current) {
            gsap.to(contentRef.current, {
                opacity: 0,
                y: -8,
                duration: 0.15,
                onComplete: () => {
                    setActiveIndex(index);
                    gsap.fromTo(
                        contentRef.current,
                        { opacity: 0, y: 12 },
                        { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }
                    );
                }
            });
        } else {
            setActiveIndex(index);
        }
    };

    // Render live SVG diagrams - centered perfectly in viewBox="0 0 500 400"
    const renderDiagram = (type) => {
        return <CapabilityDiagram type={type} />;
    };

    return (
        <section ref={sectionRef} className="deepdive_section">
            <div className="deepdive_container">
                {/* Section Header */}
                <div className="deepdive_header">
                    <h2 className="deepdive_title">
                        Deep-Dive Capabilities Built for Scale.
                    </h2>
                    <p className="deepdive_subtitle">
                        Production-grade AI systems engineered precisely for your infrastructure and security standards.
                    </p>
                </div>

                {/* Sleek Pill Tab Switcher */}
                <div className="deepdive_tabs_wrapper">
                    <div className="deepdive_tabs" role="tablist">
                        {CAPABILITIES.map((cap, idx) => {
                            const isActive = idx === activeIndex;
                            return (
                                <button
                                    key={cap.id}
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => handleTabChange(idx)}
                                    className={`deepdive_tab_btn ${isActive ? 'active' : ''}`}
                                    type="button"
                                >
                                    <span>{cap.pill}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Minimalist Interactive Showcase Card */}
                <div ref={contentRef} className="deepdive_showcase">
                    <div className="deepdive_grid">
                        {/* Left Info Column */}
                        <div className="deepdive_info">
                            <h3 className="deepdive_cap_title">{activeCap.title}</h3>
                            <p className="deepdive_cap_tagline">{activeCap.tagline}</p>

                            {/* Metrics Row */}
                            <div className="deepdive_meta_row">
                                <div className="deepdive_metrics_group">
                                    {activeCap.metrics.map((m, i) => (
                                        <div key={i} className="deepdive_metric_badge">
                                            <span className="deepdive_metric_val">{m.value}</span>
                                            <span className="deepdive_metric_lbl">{m.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Live SVG Diagram Column */}
                        <div className="deepdive_diagram_wrapper">
                            {renderDiagram(activeCap.diagram)}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
