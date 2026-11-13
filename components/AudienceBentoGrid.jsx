'use client';

import React from 'react';

export default function AudienceBentoGrid() {
    return (
        <section className="section_bento padding-global" id="audiences">
            <div className="container-large padding-section-large">
                <div style={{ maxWidth: 'var(--container--medium)', marginBottom: 'var(--space--48)' }}>
                    <div className="subheadline is-signal">WHO WE HELP</div>
                    <h2 style={{ marginTop: 'var(--space--16)' }}>Architected for High-Stakes Enterprise Environments.</h2>
                    <p className="hero_text is-left-aligned" style={{ marginTop: 'var(--space--24)', color: 'var(--color--ash)' }}>
                        We partner with ambitious leaders, regulated institutions, product engineering teams, and fast-growing operations to deploy production-grade AI systems.
                    </p>
                </div>

                <div className="bento-grid-custom">
                    {/* Top 2x2: Enterprise Operations Leaders */}
                    <div className="bento-card-editorial is-2x2">
                        <div className="bento-card-header">
                            <span className="bento-category-tag">ENTERPRISE & OPERATIONS</span>
                            <h3 className="bento-card-title">Operations Leaders Automating Complex Workflows.</h3>
                            <p className="bento-card-desc">
                                We help COO office and operations directors eliminate manual bottleneck friction. Our autonomous agent squads handle document processing, inventory routing, and CRM updates with 100% human oversight.
                            </p>
                        </div>

                        <div className="bento-diagram-box">
                            <div className="bento-diagram-title">OPERATIONAL AGENT SQUAD PIPELINE</div>
                            <svg className="bento-svg" viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="20" y="70" width="80" height="60" rx="4" fill="var(--color--surface)" stroke="var(--color--ash)" strokeWidth="1.5" />
                                <text x="60" y="105" fill="var(--color--bone)" fontSize="11" textAnchor="middle">RAW DATA</text>
                                
                                <path d="M100 100 H160" stroke="var(--color--border)" strokeWidth="1.5" strokeDasharray="4 4" />
                                <circle cx="0" cy="0" r="3.5" fill="var(--color--signal)">
                                    <animateMotion dur="2.5s" repeatCount="indefinite" path="M100 100 H160" />
                                </circle>

                                <rect x="160" y="30" width="180" height="140" rx="6" fill="var(--color--obsidian)" stroke="var(--color--signal)" strokeWidth="1.5" />
                                <text x="250" y="55" fill="var(--color--signal)" fontSize="12" fontWeight="bold" textAnchor="middle">AUTONOMOUS SQUAD</text>

                                <rect x="180" y="75" width="60" height="35" rx="2" fill="var(--color--surface)" stroke="var(--color--border)" />
                                <text x="210" y="96" fill="var(--color--bone)" fontSize="10" textAnchor="middle">Planner</text>

                                <rect x="260" y="75" width="60" height="35" rx="2" fill="var(--color--surface)" stroke="var(--color--border)" />
                                <text x="290" y="96" fill="var(--color--bone)" fontSize="10" textAnchor="middle">Executor</text>

                                <rect x="220" y="125" width="80" height="30" rx="2" fill="rgba(55, 226, 132, 0.05)" stroke="var(--color--signal)" />
                                <text x="260" y="144" fill="var(--color--signal)" fontSize="10" textAnchor="middle">Validator</text>

                                <path d="M340 100 H400" stroke="var(--color--border)" strokeWidth="1.5" />
                                <circle cx="0" cy="0" r="3.5" fill="var(--color--bone)">
                                    <animateMotion dur="2.5s" begin="1s" repeatCount="indefinite" path="M340 100 H400" />
                                </circle>

                                <rect x="400" y="70" width="80" height="60" rx="4" fill="var(--color--surface)" stroke="var(--color--signal)" />
                                <text x="440" y="105" fill="var(--color--signal)" fontSize="11" fontWeight="bold" textAnchor="middle">ERP / CRM</text>
                            </svg>
                        </div>
                    </div>

                    {/* Top 2x2: Regulated Sectors (Fintech, Healthcare & Legal) */}
                    <div className="bento-card-editorial is-2x2">
                        <div className="bento-card-header">
                            <span className="bento-category-tag">REGULATED SECTORS</span>
                            <h3 className="bento-card-title">Fintech, Legal & Healthcare Organizations.</h3>
                            <p className="bento-card-desc">
                                For compliance-critical institutions, data leaks and model hallucinations are non-negotiable risks. We engineer zero-trust vector-graph RAG systems with in-flight token scrubbing and SOC-2 governance.
                            </p>
                        </div>

                        <div className="bento-diagram-box">
                            <div className="bento-diagram-title">ZERO-TRUST KNOWLEDGE PROVENANCE</div>
                            <svg className="bento-svg" viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="30" y="40" width="110" height="50" rx="4" fill="var(--color--surface)" stroke="var(--color--ash)" strokeWidth="1.5" />
                                <text x="85" y="68" fill="var(--color--bone)" fontSize="11" textAnchor="middle">Vector Embeds</text>

                                <rect x="30" y="110" width="110" height="50" rx="4" fill="var(--color--surface)" stroke="var(--color--ash)" strokeWidth="1.5" />
                                <text x="85" y="138" fill="var(--color--bone)" fontSize="11" textAnchor="middle">Knowledge Graph</text>

                                <path d="M140 65 L210 100" stroke="var(--color--border)" strokeWidth="1.5" />
                                <path d="M140 135 L210 100" stroke="var(--color--border)" strokeWidth="1.5" />

                                <circle cx="210" cy="100" r="28" fill="var(--color--obsidian)" stroke="var(--color--signal)" strokeWidth="2" />
                                <text x="210" y="104" fill="var(--color--signal)" fontSize="10" fontWeight="bold" textAnchor="middle">FUSION</text>

                                <path d="M238 100 H330" stroke="var(--color--border)" strokeWidth="1.5" />
                                
                                <rect x="330" y="65" width="140" height="70" rx="4" fill="rgba(55, 226, 132, 0.03)" stroke="var(--color--signal)" strokeWidth="1.5" />
                                <text x="400" y="96" fill="var(--color--signal)" fontSize="11" fontWeight="bold" textAnchor="middle">100% FACTUAL</text>
                                <text x="400" y="116" fill="var(--color--ash)" fontSize="10" textAnchor="middle">Proven Audit Log</text>
                            </svg>
                        </div>
                    </div>

                    {/* Bottom 2x1: Product & SaaS Engineering Teams */}
                    <div className="bento-card-editorial is-2x1">
                        <div className="bento-card-header">
                            <span className="bento-category-tag">PRODUCT & SAAS TEAMS</span>
                            <h3 className="bento-card-title">Engineering Teams Adding AI Capabilities.</h3>
                            <p className="bento-card-desc">
                                We partner with CTOs and VPs of Engineering to embed fast-path multi-LLM gateways into existing codebases, operating under strict sub-500ms response SLAs with zero dependency lock-in.
                            </p>
                        </div>
                    </div>

                    {/* Bottom 2x1: Founders & Executive Boards */}
                    <div className="bento-card-editorial is-2x1">
                        <div className="bento-card-header">
                            <span className="bento-category-tag">FOUNDERS & EXECUTIVE BOARDS</span>
                            <h3 className="bento-card-title">Executives Seeking Commercial AI ROI.</h3>
                            <p className="bento-card-desc">
                                We help founders and CEOs cut through AI hype. We deliver 90-day implementation roadmaps, clear unit economic breakdowns, and tangible commercial performance metrics from day one.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
