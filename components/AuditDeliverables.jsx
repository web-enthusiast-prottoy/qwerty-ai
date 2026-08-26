'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export default function AuditDeliverables() {
    const sectionRef = useRef(null);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.deliv_card',
                { y: 35, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.65,
                    stagger: 0.12,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.deliv_grid',
                        start: 'top 82%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="deliverables"
            className="section_audit_deliverables padding-global"
            aria-label="What you receive from the AI Readiness Audit"
        >
            <div className="container-large padding-section-medium">
                
                {/* ── Section Header ── */}
                <div className="deliv_header">
                    <p className="subheadline is-signal">AUDIT DELIVERABLES</p>
                    <h2 className="deliv_title">What you receive</h2>
                    <p className="deliv_subtitle">
                        Five tangible, board-ready assets delivered at the conclusion of the audit — giving your leadership team the evidence, structure, and clarity needed to invest with confidence.
                    </p>
                </div>

                {/* ── Deliverables Grid ── */}
                <div className="deliv_grid">

                    {/* ── 01: AI readiness score (Spans 7 cols) ── */}
                    <article className="deliv_card deliv_span_7" tabIndex={0}>
                        <div className="deliv_card_frame" aria-hidden="true">
                            <span className="deliv_tick deliv_tick_tl">+</span>
                            <span className="deliv_tick deliv_tick_tr">+</span>
                            <span className="deliv_tick deliv_tick_bl">+</span>
                            <span className="deliv_tick deliv_tick_br">+</span>
                        </div>

                        <div className="deliv_card_meta">
                            <span className="deliv_index">01</span>
                            <span className="deliv_badge">Assessment Index</span>
                        </div>

                        <div className="deliv_content">
                            <h3 className="deliv_heading">AI readiness score</h3>
                            <p className="deliv_text">
                                A structured assessment across strategy, processes, data, technology, people and governance.
                            </p>
                        </div>

                        {/* Technical Schematic: 6-Pillar Assessment Breakdown */}
                        <div className="deliv_visual_container">
                            <div className="deliv_radar_matrix">
                                <div className="deliv_radar_header">
                                    <span className="deliv_mono_label">EVALUATION SPECTRUM</span>
                                    <span className="deliv_score_pill">COMPOSITE BENCHMARK</span>
                                </div>
                                <div className="deliv_pillar_bars">
                                    {[
                                        { name: 'Strategy', pct: '92%' },
                                        { name: 'Processes', pct: '84%' },
                                        { name: 'Data', pct: '76%' },
                                        { name: 'Technology', pct: '88%' },
                                        { name: 'People', pct: '80%' },
                                        { name: 'Governance', pct: '95%' }
                                    ].map((item, idx) => (
                                        <div key={idx} className="deliv_bar_row">
                                            <span className="deliv_bar_label">{item.name}</span>
                                            <div className="deliv_bar_track">
                                                <div className="deliv_bar_fill" style={{ width: item.pct }} />
                                            </div>
                                            <span className="deliv_bar_val">{item.pct}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </article>

                    {/* ── 02: Prioritised opportunity map (Spans 5 cols) ── */}
                    <article className="deliv_card deliv_span_5" tabIndex={0}>
                        <div className="deliv_card_frame" aria-hidden="true">
                            <span className="deliv_tick deliv_tick_tl">+</span>
                            <span className="deliv_tick deliv_tick_tr">+</span>
                            <span className="deliv_tick deliv_tick_bl">+</span>
                            <span className="deliv_tick deliv_tick_br">+</span>
                        </div>

                        <div className="deliv_card_meta">
                            <span className="deliv_index">02</span>
                            <span className="deliv_badge">Value Matrix</span>
                        </div>

                        <div className="deliv_content">
                            <h3 className="deliv_heading">Prioritised opportunity map</h3>
                            <p className="deliv_text">
                                A ranked list of realistic use cases based on value, feasibility, risk and likely adoption.
                            </p>
                        </div>

                        {/* Technical Schematic: 2x2 Opportunity Quadrant */}
                        <div className="deliv_visual_container">
                            <div className="deliv_matrix_box">
                                <div className="deliv_matrix_grid">
                                    <div className="deliv_quad deliv_quad_strategic">
                                        <span className="deliv_quad_tag">Strategic</span>
                                        <div className="deliv_node is-secondary">UC-03</div>
                                    </div>
                                    <div className="deliv_quad deliv_quad_priority">
                                        <span className="deliv_quad_tag is-highlight">Highest Priority</span>
                                        <div className="deliv_node is-primary">UC-01 (Pilot)</div>
                                    </div>
                                    <div className="deliv_quad deliv_quad_deprioritized">
                                        <span className="deliv_quad_tag">Deprioritise</span>
                                        <div className="deliv_node is-muted">UC-04</div>
                                    </div>
                                    <div className="deliv_quad deliv_quad_quickwins">
                                        <span className="deliv_quad_tag">Quick Win</span>
                                        <div className="deliv_node is-secondary">UC-02</div>
                                    </div>
                                </div>
                                <div className="deliv_axis_labels">
                                    <span className="deliv_axis_x">FEASIBILITY & ADOPTION &rarr;</span>
                                    <span className="deliv_axis_y">&uarr; VALUE & ROI</span>
                                </div>
                            </div>
                        </div>
                    </article>

                    {/* ── 03: Recommended pilot (Spans 4 cols) ── */}
                    <article className="deliv_card deliv_span_4" tabIndex={0}>
                        <div className="deliv_card_frame" aria-hidden="true">
                            <span className="deliv_tick deliv_tick_tl">+</span>
                            <span className="deliv_tick deliv_tick_tr">+</span>
                            <span className="deliv_tick deliv_tick_bl">+</span>
                            <span className="deliv_tick deliv_tick_br">+</span>
                        </div>

                        <div className="deliv_card_meta">
                            <span className="deliv_index">03</span>
                            <span className="deliv_badge">Blueprint</span>
                        </div>

                        <div className="deliv_content">
                            <h3 className="deliv_heading">Recommended pilot</h3>
                            <p className="deliv_text">
                                A clearly defined first project with users, systems, controls, measures and expected outcomes.
                            </p>
                        </div>

                        {/* Technical Schematic: Pilot Architecture Specification */}
                        <div className="deliv_visual_container">
                            <div className="deliv_blueprint_spec">
                                <div className="deliv_spec_row">
                                    <span className="deliv_spec_key">TARGET USERS</span>
                                    <span className="deliv_spec_val">Identified Operational Team</span>
                                </div>
                                <div className="deliv_spec_row">
                                    <span className="deliv_spec_key">SYSTEM INTEGRATION</span>
                                    <span className="deliv_spec_val">Existing API & Data Stack</span>
                                </div>
                                <div className="deliv_spec_row">
                                    <span className="deliv_spec_key">GOVERNANCE & CONTROLS</span>
                                    <span className="deliv_spec_val">Human-in-Loop Verification</span>
                                </div>
                                <div className="deliv_spec_row">
                                    <span className="deliv_spec_key">EXPECTED OUTCOMES</span>
                                    <span className="deliv_spec_val is-signal">Quantified Capacity Return</span>
                                </div>
                            </div>
                        </div>
                    </article>

                    {/* ── 04: 90-day roadmap (Spans 4 cols) ── */}
                    <article className="deliv_card deliv_span_4" tabIndex={0}>
                        <div className="deliv_card_frame" aria-hidden="true">
                            <span className="deliv_tick deliv_tick_tl">+</span>
                            <span className="deliv_tick deliv_tick_tr">+</span>
                            <span className="deliv_tick deliv_tick_bl">+</span>
                            <span className="deliv_tick deliv_tick_br">+</span>
                        </div>

                        <div className="deliv_card_meta">
                            <span className="deliv_index">04</span>
                            <span className="deliv_badge">Execution Plan</span>
                        </div>

                        <div className="deliv_content">
                            <h3 className="deliv_heading">90-day roadmap</h3>
                            <p className="deliv_text">
                                The practical steps required to prepare, build, test and evaluate the pilot.
                            </p>
                        </div>

                        {/* Technical Schematic: 4-Phase Gantt Milestone Track */}
                        <div className="deliv_visual_container">
                            <div className="deliv_roadmap_track">
                                <div className="deliv_phase_item">
                                    <div className="deliv_phase_step">01</div>
                                    <div className="deliv_phase_info">
                                        <span className="deliv_phase_name">Prepare</span>
                                        <span className="deliv_phase_sub">Data hygiene & permissions</span>
                                    </div>
                                </div>
                                <div className="deliv_phase_item">
                                    <div className="deliv_phase_step">02</div>
                                    <div className="deliv_phase_info">
                                        <span className="deliv_phase_name">Build</span>
                                        <span className="deliv_phase_sub">Agent pipeline & guardrails</span>
                                    </div>
                                </div>
                                <div className="deliv_phase_item">
                                    <div className="deliv_phase_step">03</div>
                                    <div className="deliv_phase_info">
                                        <span className="deliv_phase_name">Test</span>
                                        <span className="deliv_phase_sub">User cohort trial & tuning</span>
                                    </div>
                                </div>
                                <div className="deliv_phase_item">
                                    <div className="deliv_phase_step">04</div>
                                    <div className="deliv_phase_info">
                                        <span className="deliv_phase_name">Evaluate</span>
                                        <span className="deliv_phase_sub">KPI & ROI review</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </article>

                    {/* ── 05: Executive report and presentation (Spans 4 cols) ── */}
                    <article className="deliv_card deliv_span_4" tabIndex={0}>
                        <div className="deliv_card_frame" aria-hidden="true">
                            <span className="deliv_tick deliv_tick_tl">+</span>
                            <span className="deliv_tick deliv_tick_tr">+</span>
                            <span className="deliv_tick deliv_tick_bl">+</span>
                            <span className="deliv_tick deliv_tick_br">+</span>
                        </div>

                        <div className="deliv_card_meta">
                            <span className="deliv_index">05</span>
                            <span className="deliv_badge">Decision Asset</span>
                        </div>

                        <div className="deliv_content">
                            <h3 className="deliv_heading">Executive report and presentation</h3>
                            <p className="deliv_text">
                                A concise document leadership can use to make decisions, allocate budget and align the wider team.
                            </p>
                        </div>

                        {/* Technical Schematic: Board-Ready Decision Brief Layout */}
                        <div className="deliv_visual_container">
                            <div className="deliv_exec_dossier">
                                <div className="deliv_dossier_header">
                                    <span className="deliv_mono_code">REF: AUDIT-EXEC-BRIEF</span>
                                    <span className="deliv_status_dot">READY</span>
                                </div>
                                <ul className="deliv_dossier_list">
                                    <li className="deliv_dossier_item">
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                                            <path d="M2.5 6L4.5 8L9.5 3.5" stroke="var(--color--signal)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                        <span>Decision-Ready Board Summary</span>
                                    </li>
                                    <li className="deliv_dossier_item">
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                                            <path d="M2.5 6L4.5 8L9.5 3.5" stroke="var(--color--signal)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                        <span>Budget & Resource Allocation Model</span>
                                    </li>
                                    <li className="deliv_dossier_item">
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                                            <path d="M2.5 6L4.5 8L9.5 3.5" stroke="var(--color--signal)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                        <span>Stakeholder & Team Alignment Deck</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </article>

                </div>

            </div>
        </section>
    );
}
