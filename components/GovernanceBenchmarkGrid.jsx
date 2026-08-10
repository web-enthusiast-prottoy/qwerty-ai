import React from 'react';

const benchmarkRows = [
    {
        title: "Hallucination Control",
        desc: "How the system guarantees factual responses to complex operational queries.",
        qwerty: {
            status: "Deterministic",
            detail: "Fuses semantic vector databases with deterministic knowledge graphs. Strictly restricts output context boundaries to verified facts."
        },
        generic: {
            status: "Probabilistic",
            detail: "Relies entirely on temperature controls and standard prompt text instructions. Susceptible to model drifting and logic errors."
        }
    },
    {
        title: "System Latency SLA",
        desc: "End-to-end pipeline execution time from prompt input to execution callback.",
        qwerty: {
            status: "Sub-500ms",
            detail: "Fast path routing through an optimized model gateway and parallel multi-agent execution trees."
        },
        generic: {
            status: "Unpredictable",
            detail: "No execution orchestrator or edge routing. Performance relies entirely on raw third-party API response rates."
        }
    },
    {
        title: "Data Security & PII",
        desc: "Protection of sensitive information and compliance with privacy laws.",
        qwerty: {
            status: "Zero-Trust",
            detail: "Military-grade in-flight token scrubbing. Ephemeral sandboxed sessions run with zero telemetry retention."
        },
        generic: {
            status: "Direct Transit",
            detail: "Payloads containing plaintext credentials or customer details transit directly to public API services."
        }
    },
    {
        title: "Tool & API Execution",
        desc: "Safety checks on custom integrations and writing to external databases.",
        qwerty: {
            status: "Type-Safe Guarded",
            detail: "Strict type validation and safety check dry-runs before executing external mutations or writing API requests."
        },
        generic: {
            status: "Unvalidated",
            detail: "Directly runs code generated from raw LLM output, introducing high risk of logic loops and memory corruption."
        }
    },
    {
        title: "Regulatory Compliance",
        desc: "Audit logs, compliance logs, and standard governance trails.",
        qwerty: {
            status: "SOC-2 / HIPAA Ready",
            detail: "Full execution tree audit trails. Transparent compliance reporting built into the pipeline core."
        },
        generic: {
            status: "Non-Compliant",
            detail: "No central execution log or permission controls. High effort needed to construct audit trails manually."
        }
    }
];

export default function GovernanceBenchmarkGrid() {
    return (
        <section className="section_benchmark padding-global" id="matrix">
            <div className="container-large padding-section-large">
                <div style={{ maxWidth: 'var(--container--medium)' }}>
                    <div className="subheadline is-signal">GOVERNANCE INDEX</div>
                    <h2 style={{ marginTop: 'var(--space--16)' }}>Bespoke Architecture vs. Generic Wrappers.</h2>
                    <p className="hero_text is-left-aligned" style={{ marginTop: 'var(--space--24)', color: 'var(--color--ash)' }}>
                        Building custom AI tools involves complex security, latency, and compliance trade-offs. Here is a technical breakdown contrasting qwertyAI enterprise systems with basic third-party wraps.
                    </p>
                </div>

                <div className="benchmark-table-wrapper">
                    <table className="benchmark-table">
                        <thead>
                            <tr>
                                <th className="benchmark-th" style={{ width: '30%' }}>ARCHITECTURAL DIMENSION</th>
                                <th className="benchmark-th is-highlight" style={{ width: '35%' }}>QWERTYAI ENTERPRISE</th>
                                <th className="benchmark-th" style={{ width: '35%' }}>GENERIC WRAPPER APPROACH</th>
                            </tr>
                        </thead>
                        <tbody>
                            {benchmarkRows.map((row, idx) => (
                                <tr key={idx} className="benchmark-row">
                                    {/* Feature Title / Dimension */}
                                    <td className="benchmark-td">
                                        <div className="benchmark-feature-title">{row.title}</div>
                                        <div className="benchmark-feature-desc">{row.desc}</div>
                                    </td>
                                    
                                    {/* qwertyAI Solution */}
                                    <td className="benchmark-td benchmark-td-qwerty">
                                        <div className="benchmark-check-pill">
                                            <svg width="13" height="13" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ strokeWidth: 2.5, stroke: 'var(--color--signal)', marginRight: '6px' }}>
                                                <path d="M2.5 6L4.5 8L9.5 3.5" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>
                                            {row.qwerty.status}
                                        </div>
                                        <div style={{ color: 'var(--color--bone)' }}>{row.qwerty.detail}</div>
                                    </td>

                                    {/* Generic Approach */}
                                    <td className="benchmark-td benchmark-td-generic">
                                        <div className="benchmark-cross-pill">
                                            <svg width="13" height="13" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ strokeWidth: 2.5, stroke: 'var(--color--ash)', marginRight: '6px', opacity: 0.8 }}>
                                                <path d="M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>
                                            {row.generic.status}
                                        </div>
                                        <div>{row.generic.detail}</div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}
