'use client';

import React, { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const AUDIT_PILLARS = [
    {
        id: 'priorities',
        num: '01',
        category: 'Strategy & Operations',
        title: 'Business priorities and operational pressure points',
        summary: 'We diagnose where manual friction, delays, and capacity limits constrain growth or erode gross margin.',
        deliverable: 'Operational Friction & Capacity Heatmap',
        tags: ['Capacity Audit', 'Cost vs Velocity', 'Executive Alignment'],
    },
    {
        id: 'workflows',
        num: '02',
        category: 'Workflow Analysis',
        title: 'Repetitive and information-heavy workflows',
        summary: 'Detailed decomposition of workflows where staff repeat routine extraction, summarisation, or data routing.',
        deliverable: 'Task Automation Viability Score',
        tags: ['Step-by-Step Mapping', 'Human-in-the-Loop', 'Time Recovery'],
    },
    {
        id: 'data',
        num: '03',
        category: 'Data Infrastructure',
        title: 'Data quality and availability',
        summary: 'We evaluate the state of your documents, knowledge bases, and records to verify if they are ready for reliable AI ingestion.',
        deliverable: 'Vector & Data Ingestion Audit',
        tags: ['RAG Feasibility', 'Data Cleanliness', 'Zero Hallucination'],
    },
    {
        id: 'integrations',
        num: '04',
        category: 'Systems Architecture',
        title: 'Existing systems and integrations',
        summary: 'Assessment of your current software (CRM, ERP, internal APIs) to ensure AI layers dock cleanly without breaking legacy infrastructure.',
        deliverable: 'Integration Architecture Topology',
        tags: ['API & Webhook Hookup', 'Zero Disruption', 'Stack Compatibility'],
    },
    {
        id: 'skills',
        num: '05',
        category: 'Team & Adoption',
        title: 'Employee skills and adoption readiness',
        summary: 'Technology fails if teams resist it. We evaluate staff comfort, prompt fluency, and establish practical upskilling pathways.',
        deliverable: 'Team Readiness & Training Blueprint',
        tags: ['Change Management', 'Practical Upskilling', 'Frontline Confidence'],
    },
    {
        id: 'governance',
        num: '06',
        category: 'Security & Compliance',
        title: 'Governance, security and data protection',
        summary: 'Complete compliance check covering GDPR, IP protection, tenant isolation, and strict human-in-the-loop oversight.',
        deliverable: 'AI Governance & Privacy Matrix',
        tags: ['UK GDPR Compliant', 'Zero Data Retention', 'Human Oversight'],
    },
    {
        id: 'usecases',
        num: '07',
        category: 'Commercial Value',
        title: 'Potential use cases and expected ROI',
        summary: 'A prioritized business case ranking opportunities by implementation speed, technical feasibility, and projected financial return.',
        deliverable: 'Commercial ROI & 90-Day Roadmap',
        tags: ['Quantified Payback', '30-60-90 Day Plan', 'No Speculative Spend'],
    }
];

export default function AuditCoverage() {
    const sectionRef = useRef(null);
    const pinRef = useRef(null);

    // Pre-hide panels before first paint to prevent flash of unstyled content
    useLayoutEffect(() => {
        if (typeof window === 'undefined') return;
        const isMobile = window.matchMedia('(max-width: 767px)').matches;
        if (isMobile) return;

        const panelEls = pinRef.current?.querySelectorAll('.audit_panel');
        const bgNumEls = pinRef.current?.querySelectorAll('.audit_bg_num');

        if (panelEls) {
            panelEls.forEach((el, i) => {
                if (i > 0) {
                    gsap.set(el, { opacity: 0, y: 50 });
                }
            });
        }
        if (bgNumEls) {
            bgNumEls.forEach((el, i) => {
                gsap.set(el, { opacity: i === 0 ? 1 : 0 });
            });
        }
    }, []);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const isMobile = window.matchMedia('(max-width: 767px)').matches;

        // ─── Mobile: Simple stagger, no pin ────────────────────────────────
        if (isMobile) {
            gsap.fromTo(
                '.audit_panel',
                { y: 32, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.1,
                    duration: 0.65,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 80%',
                    },
                }
            );
            return;
        }

        // ─── Desktop: Scroll-locked reveal ─────────────────────────────────
        const panels    = gsap.utils.toArray('.audit_panel',   pinRef.current);
        const bgNums    = gsap.utils.toArray('.audit_bg_num',  pinRef.current);
        const navDots   = gsap.utils.toArray('.audit_nav_dot', pinRef.current);
        const navItems  = gsap.utils.toArray('.audit_nav_item',pinRef.current);
        const indicator = pinRef.current.querySelector('.audit_nav_indicator');

        // Measure real DOM offsets for the indicator glide
        const getIndicatorY = (idx) => {
            if (!navItems[idx] || !navItems[0]) return 0;
            return navItems[idx].offsetTop - navItems[0].offsetTop;
        };

        // Set initial states (index 0 is already visible from useLayoutEffect defaults)
        gsap.set(navDots[0],        { backgroundColor: 'var(--color--signal)', scale: 1.3 });
        gsap.set(navDots.slice(1),  { backgroundColor: 'rgba(240, 237, 232, 0.14)', scale: 1 });
        gsap.set(indicator,         { y: 0 });

        const N            = AUDIT_PILLARS.length;
        const STEP_SCROLL  = window.innerHeight * 0.85; // scroll distance per pillar

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start:   'top top',
                end:     `+=${(N - 1) * STEP_SCROLL}`,
                pin:     pinRef.current,
                scrub:   1.2,
                anticipatePin: 1,
            },
        });

        // ── Progress bar fills end-to-end across all steps ──────────────────
        tl.to('.audit_progress_fill', {
            scaleX:   1,
            ease:     'none',
            duration: N - 1,
        }, 0);

        // ── Per-step animations ──────────────────────────────────────────────
        for (let i = 0; i < N - 1; i++) {
            const t = i; // each step = 1 unit in the timeline

            // Outgoing panel — slides up and fades
            tl.to(panels[i], {
                opacity:  0,
                y:        -48,
                duration: 0.38,
                ease:     'power2.in',
            }, t + 0.05);

            // Incoming panel — rises into view
            tl.fromTo(
                panels[i + 1],
                { opacity: 0, y: 48 },
                { opacity: 1, y: 0, duration: 0.52, ease: 'power3.out' },
                t + 0.46
            );

            // Background number crossfade
            tl.to(bgNums[i],     { opacity: 0, duration: 0.28 }, t + 0.12);
            tl.to(bgNums[i + 1], { opacity: 1, duration: 0.36 }, t + 0.5);

            // Nav indicator glides to next item
            tl.to(indicator, {
                y:        getIndicatorY(i + 1),
                duration: 0.48,
                ease:     'power2.inOut',
            }, t + 0.28);

            // Deactivate outgoing nav dot
            tl.to(navDots[i], {
                backgroundColor: 'rgba(240, 237, 232, 0.14)',
                scale:    1,
                duration: 0.28,
            }, t + 0.2);

            // Activate incoming nav dot
            tl.to(navDots[i + 1], {
                backgroundColor: 'var(--color--signal)',
                scale:    1.3,
                duration: 0.3,
            }, t + 0.5);
        }

        return () => {
            ScrollTrigger.getAll().forEach(st => st.kill());
            tl.kill();
        };
    }, []);

    return (
        <>
            {/* ── Pinned scroll section ── */}
            <section
                className="section_audit-coverage"
                ref={sectionRef}
                id="coverage"
                aria-labelledby="audit-coverage-heading"
            >
                <div className="audit_pin" ref={pinRef}>

                    {/* Top progress strip */}
                    <div className="audit_progress_bar" aria-hidden="true">
                        <div className="audit_progress_fill" />
                    </div>

                    {/* Layout shell */}
                    <div className="padding-global audit_layout_shell">
                        <div className="container-large audit_inner">

                            {/* ── Left rail ── */}
                            <aside className="audit_rail" aria-label="Audit section navigation">
                                <div className="audit_rail_eyebrow">
                                    <span className="audit_framework_label">7-Point Framework</span>
                                </div>
                                <nav className="audit_nav_list">
                                    {/* Gliding active indicator */}
                                    <div className="audit_nav_indicator" aria-hidden="true" />

                                    {AUDIT_PILLARS.map((pillar, i) => (
                                        <div
                                            key={pillar.id}
                                            className="audit_nav_item"
                                            aria-current={i === 0 ? 'step' : undefined}
                                        >
                                            <div className="audit_nav_dot" aria-hidden="true" />
                                            <div className="audit_nav_text">
                                                <span className="audit_nav_num">{pillar.num}</span>
                                                <span className="audit_nav_label">{pillar.category}</span>
                                            </div>
                                        </div>
                                    ))}
                                </nav>
                            </aside>

                            {/* ── Right content ── */}
                            <div className="audit_content" role="region" aria-live="polite">

                                {/* Decorative large background numbers */}
                                <div className="audit_bg_nums" aria-hidden="true">
                                    {AUDIT_PILLARS.map((pillar) => (
                                        <span key={pillar.id} className="audit_bg_num">
                                            {pillar.num}
                                        </span>
                                    ))}
                                </div>

                                {/* Stacked content panels */}
                                <div className="audit_panels">
                                    {AUDIT_PILLARS.map((pillar, i) => (
                                        <article
                                            key={pillar.id}
                                            className="audit_panel"
                                            aria-hidden={i !== 0}
                                        >
                                            <span className="audit_panel_eyebrow">
                                                {pillar.category}
                                            </span>

                                            <h2
                                                id={i === 0 ? 'audit-coverage-heading' : undefined}
                                                className="audit_panel_title"
                                            >
                                                {pillar.title}
                                            </h2>

                                            <p className="audit_panel_desc">
                                                {pillar.summary}
                                            </p>

                                            {/* Deliverable callout */}
                                            <div className="audit_panel_deliverable">
                                                <span className="audit_panel_del_label">Deliverable</span>
                                                <span className="audit_panel_del_value">{pillar.deliverable}</span>
                                            </div>

                                            {/* Tags */}
                                            <ul className="audit_panel_tags" aria-label="Key focus areas">
                                                {pillar.tags.map((tag, ti) => (
                                                    <li key={ti} className="audit_panel_tag">{tag}</li>
                                                ))}
                                            </ul>
                                        </article>
                                    ))}
                                </div>

                            </div>{/* /audit_content */}
                        </div>{/* /audit_inner */}
                    </div>{/* /audit_layout_shell */}
                </div>{/* /audit_pin */}
            </section>

            {/* ── CTA banner (outside pinned section, appears after scroll completes) ── */}
            <div className="audit_cta_outer padding-global">
                <div className="container-large">
                    <div className="audit_bottom_banner">
                        <div className="audit_banner_content">
                            <div className="audit_banner_left">
                                <h3 className="audit_banner_title">
                                    Ready to uncover your organisation&apos;s strongest AI opportunities?
                                </h3>
                                <p className="audit_banner_subtitle">
                                    Receive a complete roadmap with quantified ROI, zero hype, and clear next steps within 14 days.
                                </p>
                            </div>
                            <div className="audit_banner_right">
                                <a href="#contact" className="button">
                                    <span className="button_text">Schedule Your Audit</span>
                                    <svg
                                        className="button_icon is-medium"
                                        width="14"
                                        height="14"
                                        viewBox="0 0 14 14"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        aria-hidden="true"
                                    >
                                        <path d="M2.91667 7H11.0833" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M7 2.91667L11.0833 7L7 11.0833" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
