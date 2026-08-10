import React from 'react';

const processSteps = [
    {
        title: "Context Mapping & Audit",
        desc: "We ingest your database schemas, API specs, and security boundaries to audit access control patterns.",
        svg: (
            <svg width="80" height="40" viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Data flow track */}
                <path d="M10 20H70" stroke="var(--color--border)" strokeWidth="1.5" strokeLinecap="round" />
                {/* Security audit filter gate */}
                <rect x="36" y="10" width="8" height="20" rx="1" fill="none" stroke="var(--color--ash)" strokeWidth="1.5" />
                {/* Eased, fading raw data packet */}
                <circle cx="0" cy="0" r="3" fill="var(--color--signal)" opacity="0">
                    <animateMotion dur="2.2s" repeatCount="indefinite" path="M10 20H36" keyTimes="0; 1" keySplines="0.25 0.1 0.25 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.15; 0.85; 1" dur="2.2s" repeatCount="indefinite" />
                </circle>
                {/* Eased, fading audited data packet */}
                <circle cx="0" cy="0" r="3" fill="var(--color--bone)" opacity="0">
                    <animateMotion dur="2.2s" begin="0.8s" repeatCount="indefinite" path="M44 20H70" keyTimes="0; 1" keySplines="0.25 0.1 0.25 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.15; 0.85; 1" dur="2.2s" begin="0.8s" repeatCount="indefinite" />
                </circle>
            </svg>
        )
    },
    {
        title: "Bespoke Blueprint Design",
        desc: "We architect vector-graph storage nodes and construct parallel task-execution orchestration trees.",
        svg: (
            <svg width="80" height="40" viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Vector db schema node */}
                <rect x="10" y="6" width="16" height="10" rx="1" stroke="var(--color--ash)" strokeWidth="1.5" />
                {/* Graph db relation node */}
                <rect x="10" y="24" width="16" height="10" rx="1" stroke="var(--color--ash)" strokeWidth="1.5" />
                {/* Connecting paths merging into central orchestrator */}
                <path d="M26 11H44V29H26" stroke="var(--color--border)" strokeWidth="1.5" fill="none" />
                <line x1="44" y1="20" x2="60" y2="20" stroke="var(--color--border)" strokeWidth="1.5" />
                {/* Orchestrator node */}
                <rect x="60" y="12" width="12" height="16" rx="2" stroke="var(--color--signal)" strokeWidth="1.5" />
                {/* Top Flow pulse */}
                <circle cx="0" cy="0" r="2.2" fill="var(--color--signal)" opacity="0">
                    <animateMotion dur="2.4s" repeatCount="indefinite" path="M26 11H44V20H60" keyTimes="0; 1" keySplines="0.25 0.1 0.25 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.15; 0.85; 1" dur="2.4s" repeatCount="indefinite" />
                </circle>
                {/* Bottom Flow pulse */}
                <circle cx="0" cy="0" r="2.2" fill="var(--color--signal)" opacity="0">
                    <animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite" path="M26 29H44V20H60" keyTimes="0; 1" keySplines="0.25 0.1 0.25 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.15; 0.85; 1" dur="2.4s" begin="1.2s" repeatCount="indefinite" />
                </circle>
            </svg>
        )
    },
    {
        title: "Deterministic Safety Tuning",
        desc: "We wire custom type-safe guardrails and feedback validators to enforce hallucination-free pipelines.",
        svg: (
            <svg width="80" height="40" viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Processor block */}
                <rect x="12" y="12" width="28" height="16" rx="2" stroke="var(--color--ash)" strokeWidth="1.5" />
                {/* Output channel */}
                <line x1="40" y1="20" x2="50" y2="20" stroke="var(--color--border)" strokeWidth="1.5" />
                {/* Validation filter */}
                <circle cx="56" cy="20" r="6" stroke="var(--color--signal)" strokeWidth="1.5" />
                {/* Loop track back to input */}
                <path d="M56 14C56 6 26 6 26 12" stroke="var(--color--border)" strokeWidth="1.2" strokeDasharray="3 3" fill="none" />
                {/* Output test pulse */}
                <circle cx="0" cy="0" r="2" fill="var(--color--signal)" opacity="0">
                    <animateMotion dur="2.5s" repeatCount="indefinite" path="M40 20H50" keyTimes="0; 1" keySplines="0.25 0.1 0.25 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.15; 0.85; 1" dur="2.5s" repeatCount="indefinite" />
                </circle>
                {/* Loop correction feedback pulse */}
                <circle cx="0" cy="0" r="1.5" fill="#27c93f" opacity="0">
                    <animateMotion dur="2.5s" begin="0.8s" repeatCount="indefinite" path="M56 14C56 6 26 6 26 12" keyTimes="0; 1" keySplines="0.25 0.1 0.25 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.15; 0.85; 1" dur="2.5s" begin="0.8s" repeatCount="indefinite" />
                </circle>
            </svg>
        )
    },
    {
        title: "Sub-500ms SLA Launch",
        desc: "We integrate your agent nodes into production edges under strict end-to-end performance latency SLAs.",
        svg: (
            <svg width="80" height="40" viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Lower Baseline floor */}
                <line x1="10" y1="30" x2="70" y2="30" stroke="var(--color--border)" strokeWidth="1.5" strokeLinecap="round" />
                {/* SLA target threshold limit (flat and low) */}
                <line x1="10" y1="12" x2="70" y2="12" stroke="var(--color--border)" strokeWidth="1" strokeDasharray="3 3" style={{ opacity: 0.3 }} />
                {/* Speed latency wave path */}
                <path d="M15 26Q30 26 40 18T65 18" stroke="var(--color--signal)" strokeWidth="2" strokeLinecap="round" fill="none" />
                {/* Eased SLA transaction pulse */}
                <circle cx="0" cy="0" r="2.5" fill="var(--color--signal)" opacity="0">
                    <animateMotion dur="2s" repeatCount="indefinite" path="M15 26Q30 26 40 18T65 18" keyTimes="0; 1" keySplines="0.25 0.1 0.25 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.1; 0.9; 1" dur="2s" repeatCount="indefinite" />
                </circle>
            </svg>
        )
    }
];

export default function ProcessGrid() {
    return (
        <section className="process-section padding-global" style={{ paddingTop: 0, paddingBottom: 0 }}>
            <div className="container-large padding-section-medium" style={{ paddingTop: 0, paddingBottom: 'var(--space--32)', borderBottom: 'none' }}>
                <div style={{ maxWidth: 'var(--container--medium)' }}>
                    <div className="subheadline is-signal">OPERATIONAL ROADMAP</div>
                    <h2 style={{ marginTop: 'var(--space--16)' }}>How We Deliver Systems to Production.</h2>
                    <p className="hero_text is-left-aligned" style={{ marginTop: 'var(--space--24)', color: 'var(--color--ash)' }}>
                        From initial schema intake to fine-tuning safe orchestration layers, we follow a rigorous type-safe engineering lifecycle to build production-grade AI.
                    </p>
                </div>

                <div className="process-timeline-container">
                    {/* Horizontal connection line for desktop */}
                    <div className="process-timeline-line" />

                    <div className="process-grid">
                        {processSteps.map((step, idx) => (
                            <div key={idx} className="process-step-card">
                                <div className="process-card-header">
                                    <div className="process-svg-wrapper">
                                        {step.svg}
                                    </div>
                                </div>
                                <h3 className="process-step-title">{step.title}</h3>
                                <p className="process-step-desc">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
