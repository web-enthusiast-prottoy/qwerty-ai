'use client';

import React, { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const PILLARS = [
    {
        id: 'strategy',
        num: '01',
        area: 'Strategy & Operations',
        title: 'Where friction is costing you money',
        body: 'We map every bottleneck — manual handoffs, slow approvals, repeated data entry — and calculate exactly how much capacity and margin each one is consuming.',
        deliverable: 'Operational Friction Heatmap',
    },
    {
        id: 'workflows',
        num: '02',
        area: 'Workflow Analysis',
        title: 'Which processes can be automated first',
        body: 'Not every workflow is automatable. We score each one by complexity, data availability, and business impact — so you invest in the right ones.',
        deliverable: 'Task Automation Viability Score',
    },
    {
        id: 'data',
        num: '03',
        area: 'Data Infrastructure',
        title: 'Whether your data is actually AI-ready',
        body: 'AI is only as reliable as the information it ingests. We evaluate document quality, knowledge base structure, and record hygiene before any model touches your data.',
        deliverable: 'Vector & Data Ingestion Audit',
    },
    {
        id: 'systems',
        num: '04',
        area: 'Systems Architecture',
        title: 'How AI layers onto your existing stack',
        body: 'CRMs, ERPs, internal APIs — we assess every integration point so AI agents connect cleanly without disrupting infrastructure you depend on.',
        deliverable: 'Integration Architecture Topology',
    },
    {
        id: 'people',
        num: '05',
        area: 'Team & Adoption',
        title: 'Whether your team will actually use it',
        body: 'Technology fails when people resist it. We assess AI fluency across roles and design practical upskilling pathways tied to real workflows, not generic training.',
        deliverable: 'Team Readiness & Training Blueprint',
    },
    {
        id: 'governance',
        num: '06',
        area: 'Security & Compliance',
        title: 'How to deploy AI without exposing your business',
        body: 'GDPR, IP protection, PII scrubbing, human oversight gates — we verify every compliance requirement before a single model is put into production.',
        deliverable: 'AI Governance & Privacy Matrix',
    },
    {
        id: 'value',
        num: '07',
        area: 'Commercial Value',
        title: 'What the ROI actually looks like',
        body: 'Every opportunity is ranked by implementation speed, technical feasibility, and projected financial return — giving you a clear go/no-go for every use case.',
        deliverable: 'Commercial ROI & 90-Day Roadmap',
    },
];

export default function AuditCoverage() {
    const wrapRef   = useRef(null); // outer scroll trigger zone
    const stageRef  = useRef(null); // the pinned viewport
    const tlRef     = useRef(null);

    /* Pre-hide content panels before first paint (avoids FOUC) */
    useLayoutEffect(() => {
        if (typeof window === 'undefined') return;
        if (window.matchMedia('(max-width: 767px)').matches) return;

        PILLARS.forEach((_, i) => {
            if (i === 0) return;
            const el = stageRef.current?.querySelector(`[data-panel="${i}"]`);
            if (el) gsap.set(el, { yPercent: 100, opacity: 0 });
        });

        // first panel visible
        const firstBg = stageRef.current?.querySelector('[data-bg="0"]');
        if (firstBg) gsap.set(firstBg, { opacity: 1 });
    }, []);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const isMobile = window.matchMedia('(max-width: 767px)').matches;

        /* ── MOBILE: simple stagger entrance, no pin ─── */
        if (isMobile) {
            const panels = gsap.utils.toArray('.ac_panel', stageRef.current);
            gsap.fromTo(
                panels,
                { y: 28, opacity: 0 },
                {
                    y: 0, opacity: 1,
                    stagger: 0.09,
                    duration: 0.6,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: wrapRef.current,
                        start: 'top 78%',
                    },
                }
            );
            return;
        }

        /* ── DESKTOP: pinned scroll-reveal ─── */
        const N            = PILLARS.length;
        const panels       = gsap.utils.toArray('.ac_panel',   stageRef.current);
        const bgNums       = gsap.utils.toArray('.ac_bg_num',  stageRef.current);
        const navDots      = gsap.utils.toArray('.ac_nav_dot', stageRef.current);
        const progressLine = stageRef.current.querySelector('.ac_progress_line');

        // Initial states: all bg nums invisible except first (set in layout effect)
        gsap.set(bgNums.slice(1), { opacity: 0 });
        gsap.set(bgNums[0],       { opacity: 1 });
        gsap.set(navDots[0],      { scaleX: 1, opacity: 1, backgroundColor: 'var(--color--signal)' });
        gsap.set(navDots.slice(1),{ scaleX: 0, opacity: 0 });

        const STEP_PX = window.innerHeight; // one full viewport per pillar

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: wrapRef.current,
                start:   'top top',
                end:     `+=${(N - 1) * STEP_PX}`,
                pin:     stageRef.current,
                scrub:   1,
                anticipatePin: 1,
            },
        });

        tlRef.current = tl;

        /* Progress bar */
        tl.to(progressLine, {
            scaleX: 1,
            ease:   'none',
            duration: N - 1,
        }, 0);

        for (let i = 0; i < N - 1; i++) {
            const t = i; // timeline position

            /* ── Outgoing panel: clip upward ── */
            tl.to(panels[i], {
                yPercent: -100,
                opacity:  0,
                duration: 0.4,
                ease:     'power3.in',
            }, t + 0.0);

            /* ── Incoming panel: rise from below ── */
            tl.fromTo(
                panels[i + 1],
                { yPercent: 100, opacity: 0 },
                { yPercent: 0,   opacity: 1, duration: 0.52, ease: 'power3.out' },
                t + 0.42
            );

            /* ── Background number crossfade ── */
            tl.to(bgNums[i],     { opacity: 0, duration: 0.3 }, t + 0.05);
            tl.to(bgNums[i + 1], { opacity: 1, duration: 0.4 }, t + 0.48);

            /* ── Nav dot: deactivate current ── */
            tl.to(navDots[i], {
                scaleX:   0,
                opacity:  0,
                duration: 0.25,
            }, t + 0.1);

            /* ── Nav dot: activate next ── */
            tl.fromTo(
                navDots[i + 1],
                { scaleX: 0, opacity: 0, backgroundColor: 'var(--color--signal)' },
                { scaleX: 1, opacity: 1, duration: 0.3  },
                t + 0.55
            );
        }

        return () => {
            tl.kill();
            ScrollTrigger.getAll().forEach(st => st.kill());
        };
    }, []);

    return (
        <>
            {/* ── Scroll trigger zone (wrapRef gets pinned internally by GSAP) ── */}
            <section
                ref={wrapRef}
                id="coverage"
                className="ac_wrap"
                aria-label="What the AI Readiness Audit covers"
            >
                {/* ── Pinned stage ── */}
                <div ref={stageRef} className="ac_stage">

                    {/* Horizontal progress rule at top */}
                    <div className="ac_progress_track" aria-hidden="true">
                        <div className="ac_progress_line" />
                    </div>

                    <div className="padding-global ac_layout">
                        <div className="container-large ac_inner">

                            {/* ── Left column: section meta + nav strip ── */}
                            <div className="ac_left">
                                <div className="ac_left_top">
                                    <p className="ac_eyebrow">AI Readiness Audit</p>
                                    <h2 className="ac_section_title">What we<br />evaluate</h2>
                                </div>

                                {/* Nav dots strip — one per pillar */}
                                <div className="ac_nav_strip" aria-hidden="true">
                                    {PILLARS.map((p, i) => (
                                        <span key={p.id} className="ac_nav_dot" />
                                    ))}
                                </div>

                                <p className="ac_left_count">
                                    <span className="ac_count_signal">07</span>
                                    {' '}evaluation areas
                                </p>
                            </div>

                            {/* ── Right column: stacked content panels ── */}
                            <div className="ac_right">
                                {/* Ghost background numbers */}
                                <div className="ac_bg_nums" aria-hidden="true">
                                    {PILLARS.map((p, i) => (
                                        <span
                                            key={p.id}
                                            className="ac_bg_num"
                                            data-bg={i}
                                        >
                                            {p.num}
                                        </span>
                                    ))}
                                </div>

                                {/* Panels — absolutely stacked */}
                                <div className="ac_panels">
                                    {PILLARS.map((p, i) => (
                                        <article
                                            key={p.id}
                                            className="ac_panel"
                                            data-panel={i}
                                            aria-hidden={i !== 0}
                                        >
                                            {/* Area label + step */}
                                            <div className="ac_panel_meta">
                                                <span className="ac_panel_area">{p.area}</span>
                                                <span className="ac_panel_step">{p.num} / 07</span>
                                            </div>

                                            {/* The title does the heavy lifting */}
                                            <h3 className="ac_panel_title">{p.title}</h3>

                                            <p className="ac_panel_body">{p.body}</p>

                                            {/* Single deliverable — clean, no badge */}
                                            <div className="ac_deliverable">
                                                <span className="ac_del_label">Deliverable —</span>
                                                <span className="ac_del_value">{p.deliverable}</span>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* ── CTA banner — natural flow after pin resolves ── */}
            <div className="ac_cta_row padding-global">
                <div className="container-large">
                    <div className="ac_cta_inner">
                        <p className="ac_cta_text">
                            Receive a complete roadmap — quantified ROI, zero hype, clear next steps — within 14 days.
                        </p>
                        <a href="#contact" className="button">
                            <span className="button_text">Schedule Your Audit</span>
                            <svg
                                className="button_icon is-medium"
                                width="14" height="14"
                                viewBox="0 0 14 14"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path d="M2.917 7h8.166" stroke="currentColor" strokeWidth="1.167" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M7 2.917L11.083 7 7 11.083" stroke="currentColor" strokeWidth="1.167" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}
