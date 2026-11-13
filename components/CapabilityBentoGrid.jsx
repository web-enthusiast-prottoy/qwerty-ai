import React from 'react';

export default function CapabilityBentoGrid() {
    return (
        <section className="section_bento padding-global">
            <div className="container-large padding-section-large">
                <div style={{ marginBottom: 'var(--space--64)' }}>
                    <div className="subheadline is-signal">CORE ARCHITECTURE</div>
                    <h2 style={{ marginTop: 'var(--space--16)', maxWidth: '24ch' }}>Engineered for Deterministic Scale.</h2>
                </div>
                
                <div className="bento-grid">
                    {/* 1. Autonomous Agent Squads (2x2) */}
                    <div className="bento-card bento-span-2x2">
                        <div className="bento-eyebrow">Execution Engine</div>
                        <h3 className="bento-title">Autonomous Agent Squads</h3>
                        <p className="bento-text">Multi-agent swarms with specialized roles, bounded by strict procedural guardrails for deterministic task completion.</p>
                        <div className="bento-visual" style={{ minHeight: '200px' }}>
                            <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
                                <defs>
                                    <pattern id="grid-agents" width="20" height="20" patternUnits="userSpaceOnUse">
                                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(240, 237, 232, 0.02)" strokeWidth="1"/>
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#grid-agents)" />

                                {/* Flow Connectors */}
                                <path d="M 70 90 H 120" stroke="rgba(55, 226, 132, 0.3)" strokeWidth="1.5" strokeDasharray="3 3" />
                                <path d="M 190 90 C 205 90, 205 50, 220 50" stroke="rgba(240, 237, 232, 0.15)" strokeWidth="1.5" />
                                <path d="M 190 90 C 205 90, 205 130, 220 130" stroke="rgba(240, 237, 232, 0.15)" strokeWidth="1.5" />
                                <path d="M 280 50 C 295 50, 295 90, 310 90" stroke="rgba(240, 237, 232, 0.15)" strokeWidth="1.5" />
                                <path d="M 280 130 C 295 130, 295 90, 310 90" stroke="rgba(240, 237, 232, 0.15)" strokeWidth="1.5" />

                                {/* Input Node */}
                                <rect x="10" y="70" width="60" height="40" rx="2" fill="var(--color--surface)" stroke="rgba(240, 237, 232, 0.08)" />
                                <text x="40" y="88" fill="var(--color--ash)" fontSize="7" fontFamily="monospace" textAnchor="middle">INPUT</text>
                                <text x="40" y="100" fill="var(--color--bone)" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">User Goal</text>

                                {/* Planner Node */}
                                <rect x="120" y="70" width="70" height="40" rx="2" fill="var(--color--surface)" stroke="var(--color--signal)" strokeWidth="1" />
                                <text x="155" y="88" fill="var(--color--signal)" fontSize="7" fontFamily="monospace" textAnchor="middle">PLANNER</text>
                                <text x="155" y="99" fill="var(--color--bone)" fontSize="8.5" fontFamily="sans-serif" textAnchor="middle">Orchestrator</text>

                                {/* Agent 1 */}
                                <rect x="220" y="30" width="60" height="40" rx="2" fill="var(--color--surface)" stroke="rgba(240, 237, 232, 0.08)" />
                                <text x="250" y="48" fill="var(--color--ash)" fontSize="7" fontFamily="monospace" textAnchor="middle">AGENT 01</text>
                                <text x="250" y="59" fill="var(--color--bone)" fontSize="8" fontFamily="sans-serif" textAnchor="middle">Research</text>

                                {/* Agent 2 */}
                                <rect x="220" y="110" width="60" height="40" rx="2" fill="var(--color--surface)" stroke="rgba(240, 237, 232, 0.08)" />
                                <text x="250" y="128" fill="var(--color--ash)" fontSize="7" fontFamily="monospace" textAnchor="middle">AGENT 02</text>
                                <text x="250" y="139" fill="var(--color--bone)" fontSize="8" fontFamily="sans-serif" textAnchor="middle">Synthesis</text>

                                {/* Auditor Node */}
                                <rect x="310" y="70" width="80" height="40" rx="2" fill="var(--color--surface)" stroke="rgba(55, 226, 132, 0.4)" strokeWidth="1" />
                                <text x="350" y="88" fill="var(--color--signal)" fontSize="7" fontFamily="monospace" textAnchor="middle">AUDITOR</text>
                                <text x="350" y="99" fill="var(--color--bone)" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">Deterministic</text>
                            </svg>
                        </div>
                    </div>

                    {/* 2. Hybrid Vector & Knowledge Graph RAG (2x2) */}
                    <div className="bento-card bento-span-2x2">
                        <div className="bento-eyebrow">Memory Architecture</div>
                        <h3 className="bento-title">Hybrid Vector & Graph RAG</h3>
                        <p className="bento-text">Fusing semantic vector similarity with deterministic knowledge graphs for zero-hallucination recall.</p>
                        <div className="bento-visual" style={{ minHeight: '200px' }}>
                            <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
                                <defs>
                                    <pattern id="grid-rag" width="20" height="20" patternUnits="userSpaceOnUse">
                                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(240, 237, 232, 0.02)" strokeWidth="1"/>
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#grid-rag)" />

                                {/* Flow Connectors to Resolver */}
                                <path d="M 90 90 C 110 90, 130 130, 150 130" stroke="rgba(240, 237, 232, 0.15)" strokeWidth="1.5" />
                                <path d="M 310 90 C 290 90, 270 130, 250 130" stroke="rgba(240, 237, 232, 0.15)" strokeWidth="1.5" />

                                {/* Vector DB Column */}
                                <g transform="translate(10, 20)">
                                    <rect x="0" y="0" width="85" height="80" rx="2" fill="var(--color--surface)" stroke="rgba(240, 237, 232, 0.08)" />
                                    <text x="42" y="16" fill="var(--color--ash)" fontSize="7" fontFamily="monospace" textAnchor="middle">VECTOR DB</text>
                                    {/* Abstract Vector Cloud */}
                                    <circle cx="25" cy="40" r="2.5" fill="rgba(240, 237, 232, 0.2)" />
                                    <circle cx="45" cy="35" r="2.5" fill="rgba(240, 237, 232, 0.2)" />
                                    <circle cx="65" cy="45" r="2.5" fill="rgba(240, 237, 232, 0.2)" />
                                    <circle cx="42" cy="55" r="3" fill="var(--color--signal)" />
                                    <circle cx="42" cy="55" r="10" stroke="var(--color--signal)" strokeOpacity="0.3" strokeWidth="0.75" strokeDasharray="2 2" fill="none" />
                                    <text x="42" y="72" fill="var(--color--bone)" fontSize="7.5" fontFamily="sans-serif" textAnchor="middle">Semantic match</text>
                                </g>

                                {/* Knowledge Graph Column */}
                                <g transform="translate(305, 20)">
                                    <rect x="0" y="0" width="85" height="80" rx="2" fill="var(--color--surface)" stroke="rgba(240, 237, 232, 0.08)" />
                                    <text x="42" y="16" fill="var(--color--ash)" fontSize="7" fontFamily="monospace" textAnchor="middle">GRAPH DB</text>
                                    {/* Abstract Nodes and Links */}
                                    <circle cx="25" cy="45" r="2.5" fill="var(--color--bone)" />
                                    <circle cx="60" cy="38" r="2.5" fill="var(--color--bone)" />
                                    <circle cx="45" cy="55" r="3" fill="var(--color--signal)" />
                                    <line x1="25" y1="45" x2="45" y2="55" stroke="rgba(240, 237, 232, 0.3)" strokeWidth="1" />
                                    <line x1="60" y1="38" x2="45" y2="55" stroke="rgba(240, 237, 232, 0.3)" strokeWidth="1" />
                                    <text x="42" y="72" fill="var(--color--bone)" fontSize="7.5" fontFamily="sans-serif" textAnchor="middle">Exact relations</text>
                                </g>

                                {/* Center Fusion Engine */}
                                <rect x="150" y="110" width="100" height="40" rx="2" fill="var(--color--surface)" stroke="var(--color--signal)" strokeWidth="1" />
                                <text x="200" y="127" fill="var(--color--signal)" fontSize="7" fontFamily="monospace" fontWeight="bold" textAnchor="middle">FUSION RESOLVER</text>
                                <text x="200" y="138" fill="var(--color--bone)" fontSize="7.5" fontFamily="sans-serif" textAnchor="middle">Verified Context Payload</text>
                            </svg>
                        </div>
                    </div>

                    {/* 3. Dynamic Multi-LLM Router (2x1) */}
                    <div className="bento-card bento-span-2x1">
                        <div className="bento-eyebrow">Routing</div>
                        <h3 className="bento-title">Dynamic Multi-LLM</h3>
                        <p className="bento-text" style={{ marginBottom: 0, maxWidth: '85%' }}>Real-time model routing across OpenAI, Anthropic, and open-weight models based on cost constraints, latency SLA, and context window requirements.</p>
                    </div>

                    {/* 4. Zero-Trust Security & PII Redaction (2x1) */}
                    <div className="bento-card bento-span-2x1">
                        <div className="bento-eyebrow">Compliance</div>
                        <h3 className="bento-title">Zero-Trust Security</h3>
                        <p className="bento-text" style={{ marginBottom: 0, maxWidth: '85%' }}>Military-grade PII scrubbing and ephemeral sandboxing for all inference workloads. SOC-2 Type II, HIPAA ready, and natively GDPR compliant.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
