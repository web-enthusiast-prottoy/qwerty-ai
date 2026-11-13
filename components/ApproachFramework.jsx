'use client';

import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitText from '@/components/SplitText';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const STAGES = [
    {
        id: 'discover',
        num: '01',
        name: 'Discover',
        lead: 'We learn how your organisation works today.',
        body: 'That includes the systems you use, the information your teams rely on, the tasks that consume time and the outcomes leadership wants to improve.',
        insight: 'We speak to the people doing the work, not only the people approving the budget.',
        svg: (
            <svg width="100%" height="100%" viewBox="0 0 440 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Discovery Systems Audit and Bottleneck Extraction Engine">
                {/* Background Blueprint Grid */}
                <path d="M15 55H425M15 115H425M15 175H425" stroke="rgba(240, 237, 232, 0.04)" strokeWidth="1" strokeDasharray="4 4" />
                <path d="M85 15V215M220 15V215M355 15V215" stroke="rgba(240, 237, 232, 0.04)" strokeWidth="1" strokeDasharray="4 4" />

                {/* Left System Ingestion Nodes */}
                <g>
                    {/* Source 1: CRM & ERP */}
                    <rect x="20" y="30" width="105" height="34" rx="2" fill="rgba(17, 17, 22, 0.95)" stroke="var(--color--border)" strokeWidth="1.2" />
                    <circle cx="32" cy="47" r="3" fill="var(--color--signal)">
                        <animate attributeName="opacity" values="0.4; 1; 0.4" dur="2s" repeatCount="indefinite" />
                    </circle>
                    <text x="42" y="45" fill="var(--color--bone)" fontSize="8.5" fontFamily="var(--font--family-main)" fontWeight="600">CRM / ERP DATA</text>
                    <text x="42" y="56" fill="var(--color--ash)" fontSize="6.5" fontFamily="var(--font--family-mono)">[SYNC: ACTIVE]</text>

                    {/* Source 2: Docs & Knowledge */}
                    <rect x="20" y="86" width="105" height="34" rx="2" fill="rgba(17, 17, 22, 0.95)" stroke="var(--color--border)" strokeWidth="1.2" />
                    <circle cx="32" cy="103" r="3" fill="var(--color--signal)">
                        <animate attributeName="opacity" values="0.4; 1; 0.4" dur="2s" begin="0.6s" repeatCount="indefinite" />
                    </circle>
                    <text x="42" y="101" fill="var(--color--bone)" fontSize="8.5" fontFamily="var(--font--family-main)" fontWeight="600">DOCS & FILES</text>
                    <text x="42" y="112" fill="var(--color--ash)" fontSize="6.5" fontFamily="var(--font--family-mono)">[INGEST: 2.4k]</text>

                    {/* Source 3: Frontline Tasks */}
                    <rect x="20" y="142" width="105" height="34" rx="2" fill="rgba(17, 17, 22, 0.95)" stroke="var(--color--border)" strokeWidth="1.2" />
                    <circle cx="32" cy="159" r="3" fill="var(--color--signal)">
                        <animate attributeName="opacity" values="0.4; 1; 0.4" dur="2s" begin="1.2s" repeatCount="indefinite" />
                    </circle>
                    <text x="42" y="157" fill="var(--color--bone)" fontSize="8.5" fontFamily="var(--font--family-main)" fontWeight="600">MANUAL TASKS</text>
                    <text x="42" y="168" fill="var(--color--ash)" fontSize="6.5" fontFamily="var(--font--family-mono)">[42% DRAG TIME]</text>
                </g>

                {/* Intake Conduit Circuit Tracks */}
                <path d="M125 47H160V103H175" stroke="var(--color--border)" strokeWidth="1.2" fill="none" />
                <path d="M125 103H175" stroke="var(--color--border)" strokeWidth="1.2" fill="none" />
                <path d="M125 159H160V103H175" stroke="var(--color--border)" strokeWidth="1.2" fill="none" />

                {/* Animated Data Packets Flowing to Central Engine */}
                <circle cx="0" cy="0" r="2.5" fill="var(--color--signal)">
                    <animateMotion dur="2.4s" repeatCount="indefinite" path="M125 47H160V103H175" keyTimes="0; 1" keySplines="0.2 0.8 0.2 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.15; 0.85; 1" dur="2.4s" repeatCount="indefinite" />
                </circle>
                <circle cx="0" cy="0" r="2.5" fill="var(--color--signal)">
                    <animateMotion dur="2.4s" begin="0.8s" repeatCount="indefinite" path="M125 103H175" keyTimes="0; 1" keySplines="0.2 0.8 0.2 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.15; 0.85; 1" dur="2.4s" begin="0.8s" repeatCount="indefinite" />
                </circle>
                <circle cx="0" cy="0" r="2.5" fill="var(--color--signal)">
                    <animateMotion dur="2.4s" begin="1.6s" repeatCount="indefinite" path="M125 159H160V103H175" keyTimes="0; 1" keySplines="0.2 0.8 0.2 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.15; 0.85; 1" dur="2.4s" begin="1.6s" repeatCount="indefinite" />
                </circle>

                {/* Central Discovery & Bottleneck Audit Hub */}
                <rect x="175" y="65" width="90" height="76" rx="3" fill="rgba(17, 17, 22, 0.95)" stroke="var(--color--signal)" strokeWidth="1.2" />
                <rect x="180" y="70" width="80" height="66" rx="2" fill="rgba(55, 226, 132, 0.03)" />
                
                {/* Radar Scanning Line */}
                <line x1="182" y1="103" x2="258" y2="103" stroke="var(--color--signal)" strokeWidth="1" opacity="0.8">
                    <animateTransform attributeName="transform" type="rotate" from="0 220 103" to="360 220 103" dur="4s" repeatCount="indefinite" />
                </line>
                <circle cx="220" cy="103" r="18" stroke="var(--color--signal)" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
                <circle cx="220" cy="103" r="3" fill="var(--color--signal)" />

                <text x="220" y="127" fill="var(--color--signal)" fontSize="7" fontFamily="var(--font--family-mono)" textAnchor="middle" fontWeight="700" letterSpacing="0.08em">AUDIT SCAN</text>

                {/* Output Conduits */}
                <path d="M265 103H285V60H305" stroke="var(--color--signal)" strokeWidth="1.2" fill="none" />
                <path d="M265 103H285V146H305" stroke="var(--color--border)" strokeWidth="1.2" fill="none" />

                {/* Animated Output Insight Pulses */}
                <circle cx="0" cy="0" r="2.5" fill="var(--color--signal)">
                    <animateMotion dur="2.2s" begin="0.5s" repeatCount="indefinite" path="M265 103H285V60H305" keyTimes="0; 1" keySplines="0.2 0.8 0.2 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.15; 0.85; 1" dur="2.2s" begin="0.5s" repeatCount="indefinite" />
                </circle>
                <circle cx="0" cy="0" r="2.5" fill="var(--color--bone)">
                    <animateMotion dur="2.2s" begin="1.3s" repeatCount="indefinite" path="M265 103H285V146H305" keyTimes="0; 1" keySplines="0.2 0.8 0.2 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.15; 0.85; 1" dur="2.2s" begin="1.3s" repeatCount="indefinite" />
                </circle>

                {/* Right Verified Outputs */}
                <g>
                    {/* Output 1: Frontline Operators */}
                    <rect x="305" y="42" width="115" height="36" rx="2" fill="rgba(17, 17, 22, 0.95)" stroke="var(--color--signal)" strokeWidth="1.2" />
                    <text x="315" y="58" fill="var(--color--signal)" fontSize="8.5" fontFamily="var(--font--family-main)" fontWeight="700">FRONTLINE NEEDS</text>
                    <text x="315" y="70" fill="var(--color--bone)" fontSize="7" fontFamily="var(--font--family-mono)">[Bottlenecks Mapped]</text>

                    {/* Output 2: Leadership Goals */}
                    <rect x="305" y="128" width="115" height="36" rx="2" fill="rgba(17, 17, 22, 0.95)" stroke="var(--color--border)" strokeWidth="1.2" />
                    <text x="315" y="144" fill="var(--color--bone)" fontSize="8.5" fontFamily="var(--font--family-main)" fontWeight="600">LEADERSHIP GOALS</text>
                    <text x="315" y="156" fill="var(--color--ash)" fontSize="7" fontFamily="var(--font--family-mono)">[Strategic Value Align]</text>
                </g>

                {/* Bottom Status Banner */}
                <rect x="120" y="195" width="200" height="20" rx="2" fill="rgba(55, 226, 132, 0.05)" stroke="rgba(55, 226, 132, 0.2)" />
                <text x="220" y="208" fill="var(--color--signal)" fontSize="7" fontFamily="var(--font--family-mono)" textAnchor="middle" letterSpacing="0.06em">EVIDENCE-BASED DISCOVERY COMPLETE</text>
            </svg>
        )
    },
    {
        id: 'prioritise',
        num: '02',
        name: 'Prioritise',
        lead: 'Not every AI idea deserves investment.',
        body: 'We score opportunities against value, frequency, data readiness, implementation effort, risk and likely adoption. This creates a short list of projects with a realistic commercial case.',
        insight: 'We filter out tech hype to isolate the few projects with undeniable operational ROI.',
        svg: (
            <svg width="100%" height="100%" viewBox="0 0 440 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="6-Axis Commercial Scoring and High-ROI Targeting Funnel">
                {/* Background Blueprint Grid */}
                <path d="M15 55H425M15 115H425M15 175H425" stroke="rgba(240, 237, 232, 0.04)" strokeWidth="1" strokeDasharray="4 4" />

                {/* Left: 2D Value vs Effort Matrix */}
                <rect x="25" y="25" width="175" height="155" rx="2" fill="rgba(17, 17, 22, 0.8)" stroke="var(--color--border)" strokeWidth="1.2" />
                <line x1="25" y1="102" x2="200" y2="102" stroke="rgba(240, 237, 232, 0.08)" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="112" y1="25" x2="112" y2="180" stroke="rgba(240, 237, 232, 0.08)" strokeWidth="1" strokeDasharray="3 3" />

                {/* Top-Right Quadrant: High Impact Sweet Spot */}
                <rect x="112" y="25" width="88" height="77" fill="rgba(55, 226, 132, 0.06)" />
                <text x="156" y="42" fill="var(--color--signal)" fontSize="7.5" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="700" letterSpacing="0.08em">HIGH-ROI TARGET</text>

                {/* Matrix Axes Labels */}
                <text x="112" y="18" fill="var(--color--ash)" fontSize="7" fontFamily="var(--font--family-mono)" textAnchor="middle">COMMERCIAL VALUE ↑</text>
                <text x="204" y="105" fill="var(--color--ash)" fontSize="7" fontFamily="var(--font--family-mono)" textAnchor="start">EASE OF ADOPTION →</text>

                {/* Discarded/Deprioritised Idea Nodes */}
                <circle cx="60" cy="140" r="3.5" fill="rgba(240, 237, 232, 0.2)" />
                <text x="60" y="152" fill="var(--color--ash)" fontSize="6" fontFamily="var(--font--family-main)" textAnchor="middle">Low Value</text>

                <circle cx="75" cy="65" r="3.5" fill="rgba(240, 237, 232, 0.2)" />
                <text x="75" y="77" fill="var(--color--ash)" fontSize="6" fontFamily="var(--font--family-main)" textAnchor="middle">High Effort</text>

                <circle cx="150" cy="145" r="3.5" fill="rgba(240, 237, 232, 0.2)" />
                <text x="150" y="157" fill="var(--color--ash)" fontSize="6" fontFamily="var(--font--family-main)" textAnchor="middle">Friction</text>

                {/* The Target Acquired Top Project Node */}
                <g>
                    <circle cx="160" cy="60" r="14" stroke="var(--color--signal)" strokeWidth="1" strokeDasharray="3 3" opacity="0.6">
                        <animateTransform attributeName="transform" type="rotate" from="0 160 60" to="360 160 60" dur="8s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="160" cy="60" r="7" fill="rgba(55, 226, 132, 0.2)" stroke="var(--color--signal)" strokeWidth="1.2" />
                    <circle cx="160" cy="60" r="3" fill="var(--color--signal)">
                        <animate attributeName="r" values="2.5; 4; 2.5" dur="1.8s" repeatCount="indefinite" />
                    </circle>
                </g>

                {/* Scoring Connection Track */}
                <path d="M174 60H225" stroke="var(--color--signal)" strokeWidth="1.2" />
                <circle cx="0" cy="0" r="2.5" fill="var(--color--signal)">
                    <animateMotion dur="1.8s" repeatCount="indefinite" path="M174 60H225" keyTimes="0; 1" keySplines="0.2 0.8 0.2 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.15; 0.85; 1" dur="1.8s" repeatCount="indefinite" />
                </circle>

                {/* Right: 6-Dimension Score Breakdown */}
                <rect x="225" y="25" width="190" height="155" rx="2" fill="rgba(17, 17, 22, 0.95)" stroke="var(--color--border)" strokeWidth="1.2" />
                <text x="240" y="44" fill="var(--color--bone)" fontSize="9" fontFamily="var(--font--family-main)" fontWeight="700">6-AXIS SCORING</text>
                <text x="395" y="44" fill="var(--color--signal)" fontSize="8" fontFamily="var(--font--family-mono)" textAnchor="end" fontWeight="700">SCORE: 94/100</text>

                {/* Criterion 1 */}
                <text x="240" y="63" fill="var(--color--ash)" fontSize="7" fontFamily="var(--font--family-main)">Value & Frequency</text>
                <rect x="315" y="58" width="85" height="5" rx="1" fill="rgba(240, 237, 232, 0.06)" />
                <rect x="315" y="58" width="80" height="5" rx="1" fill="var(--color--signal)">
                    <animate attributeName="width" values="0; 80" dur="1.2s" fill="freeze" />
                </rect>

                {/* Criterion 2 */}
                <text x="240" y="84" fill="var(--color--ash)" fontSize="7" fontFamily="var(--font--family-main)">Data Readiness</text>
                <rect x="315" y="79" width="85" height="5" rx="1" fill="rgba(240, 237, 232, 0.06)" />
                <rect x="315" y="79" width="68" height="5" rx="1" fill="var(--color--signal)">
                    <animate attributeName="width" values="0; 68" dur="1.4s" fill="freeze" />
                </rect>

                {/* Criterion 3 */}
                <text x="240" y="105" fill="var(--color--ash)" fontSize="7" fontFamily="var(--font--family-main)">Low Dev Effort</text>
                <rect x="315" y="100" width="85" height="5" rx="1" fill="rgba(240, 237, 232, 0.06)" />
                <rect x="315" y="100" width="76" height="5" rx="1" fill="var(--color--signal)">
                    <animate attributeName="width" values="0; 76" dur="1.6s" fill="freeze" />
                </rect>

                {/* Criterion 4 */}
                <text x="240" y="126" fill="var(--color--ash)" fontSize="7" fontFamily="var(--font--family-main)">Risk Mitigation</text>
                <rect x="315" y="121" width="85" height="5" rx="1" fill="rgba(240, 237, 232, 0.06)" />
                <rect x="315" y="121" width="82" height="5" rx="1" fill="var(--color--signal)">
                    <animate attributeName="width" values="0; 82" dur="1.8s" fill="freeze" />
                </rect>

                {/* Criterion 5 */}
                <text x="240" y="147" fill="var(--color--ash)" fontSize="7" fontFamily="var(--font--family-main)">Adoption Likelihood</text>
                <rect x="315" y="142" width="85" height="5" rx="1" fill="rgba(240, 237, 232, 0.06)" />
                <rect x="315" y="142" width="74" height="5" rx="1" fill="var(--color--signal)">
                    <animate attributeName="width" values="0; 74" dur="2s" fill="freeze" />
                </rect>

                {/* Bottom Decision Banner */}
                <rect x="120" y="195" width="200" height="20" rx="2" fill="rgba(55, 226, 132, 0.05)" stroke="rgba(55, 226, 132, 0.2)" />
                <text x="220" y="208" fill="var(--color--signal)" fontSize="7" fontFamily="var(--font--family-mono)" textAnchor="middle" letterSpacing="0.06em">COMMERCIAL SHORTLIST CONFIRMED</text>
            </svg>
        )
    },
    {
        id: 'govern',
        num: '03',
        name: 'Govern',
        lead: 'Before anything goes live, we define the controls around it.',
        body: 'This can include approved tools, data handling, user permissions, human approval, output checking, incident reporting and supplier review.',
        insight: 'Governance is designed around the use case. It should be strong enough to protect the organisation without making useful work impossible.',
        svg: (
            <svg width="100%" height="100%" viewBox="0 0 440 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Security Guardrails, PII Sanitizer and Human Approval Checkpoint">
                {/* Background Blueprint Grid */}
                <path d="M15 55H425M15 115H425M15 175H425" stroke="rgba(240, 237, 232, 0.04)" strokeWidth="1" strokeDasharray="4 4" />

                {/* Left: Input Payload with Raw Sensitive Query */}
                <rect x="20" y="86" width="85" height="38" rx="2" fill="rgba(17, 17, 22, 0.9)" stroke="var(--color--border)" strokeWidth="1.2" />
                <text x="62" y="103" fill="var(--color--bone)" fontSize="8.5" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="600">INPUT DATA</text>
                <text x="62" y="115" fill="var(--color--ash)" fontSize="6.5" fontFamily="var(--font--family-mono)" textAnchor="middle">[RAW PROMPT]</text>

                {/* Pathway to Perimeter */}
                <path d="M105 105H125" stroke="var(--color--border)" strokeWidth="1.2" />
                <circle cx="0" cy="0" r="2.5" fill="var(--color--bone)">
                    <animateMotion dur="2.8s" repeatCount="indefinite" path="M105 105H125H215H310H330" keyTimes="0; 1" keySplines="0.2 0.8 0.2 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 1; 0" keyTimes="0; 0.1; 0.5; 0.9; 1" dur="2.8s" repeatCount="indefinite" />
                </circle>

                {/* Governance Boundary Container */}
                <rect x="125" y="28" width="185" height="154" rx="3" fill="rgba(17, 17, 22, 0.85)" stroke="var(--color--signal)" strokeWidth="1.2" strokeDasharray="5 3" />
                <text x="217" y="46" fill="var(--color--signal)" fontSize="8" fontFamily="var(--font--family-mono)" textAnchor="middle" fontWeight="700" letterSpacing="0.08em">GOVERNANCE BOUNDARY</text>

                {/* Checkpoint 1: PII Redaction / Sanitizer */}
                <rect x="138" y="60" width="75" height="42" rx="2" fill="rgba(24, 24, 32, 0.95)" stroke="var(--color--border)" strokeWidth="1" />
                <text x="175" y="78" fill="var(--color--bone)" fontSize="8" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="600">PII SCRUB</text>
                <text x="175" y="91" fill="var(--color--signal)" fontSize="6.5" fontFamily="var(--font--family-mono)" textAnchor="middle">[REDACTED ✓]</text>

                {/* Checkpoint 2: Human Sign-Off Gate */}
                <rect x="222" y="60" width="75" height="42" rx="2" fill="rgba(24, 24, 32, 0.95)" stroke="var(--color--signal)" strokeWidth="1.2" />
                <text x="259" y="78" fill="var(--color--signal)" fontSize="8" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="700">HUMAN GATE</text>
                <text x="259" y="91" fill="var(--color--bone)" fontSize="6.5" fontFamily="var(--font--family-mono)" textAnchor="middle">[APPROVED ✓]</text>

                {/* Checkpoint 3: Audit Trail & SOC2 Log */}
                <rect x="138" y="118" width="159" height="48" rx="2" fill="rgba(24, 24, 32, 0.95)" stroke="var(--color--border)" strokeWidth="1" />
                <text x="217" y="136" fill="var(--color--bone)" fontSize="8" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="600">DETERMINISTIC AUDIT TRAIL</text>
                <text x="217" y="150" fill="var(--color--ash)" fontSize="7" fontFamily="var(--font--family-mono)" textAnchor="middle">LOG #0941 // ENCRYPTED & IMMUTABLE</text>

                {/* Internal Connections */}
                <path d="M213 81H222" stroke="var(--color--signal)" strokeWidth="1.2" />
                <path d="M259 102V118" stroke="var(--color--signal)" strokeWidth="1.2" />

                {/* Right: Governed & Verified Exit */}
                <path d="M297 142H318V105H330" stroke="var(--color--signal)" strokeWidth="1.2" fill="none" />
                <rect x="330" y="86" width="90" height="38" rx="2" fill="rgba(17, 17, 22, 0.95)" stroke="var(--color--signal)" strokeWidth="1.2" />
                <text x="375" y="103" fill="var(--color--signal)" fontSize="8.5" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="700">GOVERNED</text>
                <text x="375" y="115" fill="var(--color--bone)" fontSize="6.5" fontFamily="var(--font--family-mono)" textAnchor="middle">[ZERO DATA LEAK]</text>

                {/* Bottom Status Banner */}
                <rect x="120" y="195" width="200" height="20" rx="2" fill="rgba(55, 226, 132, 0.05)" stroke="rgba(55, 226, 132, 0.2)" />
                <text x="220" y="208" fill="var(--color--signal)" fontSize="7" fontFamily="var(--font--family-mono)" textAnchor="middle" letterSpacing="0.06em">ZERO RISK // AUDITABLE GOVERNANCE</text>
            </svg>
        )
    },
    {
        id: 'build',
        num: '04',
        name: 'Build',
        lead: 'We design the smallest useful version of the system.',
        body: 'We design the smallest useful version of the system, test it against real examples and improve it with the people who will use it. Depending on the project, this could involve existing workplace AI, workflow platforms, APIs, knowledge retrieval, custom interfaces or secure internal tools.',
        insight: 'Rapid prototyping on real work with frontline feedback — delivering practical utility in weeks, not years.',
        svg: (
            <svg width="100%" height="100%" viewBox="0 0 440 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Smallest Useful MVP Build Pipeline and Real User Feedback Loop">
                {/* Background Blueprint Grid */}
                <path d="M15 55H425M15 115H425M15 175H425" stroke="rgba(240, 237, 232, 0.04)" strokeWidth="1" strokeDasharray="4 4" />

                {/* Left Modular Architecture Building Blocks */}
                <g>
                    <rect x="20" y="30" width="100" height="28" rx="2" fill="rgba(17, 17, 22, 0.9)" stroke="var(--color--border)" strokeWidth="1" />
                    <text x="70" y="47" fill="var(--color--bone)" fontSize="8" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="600">WORKPLACE AI</text>

                    <rect x="20" y="66" width="100" height="28" rx="2" fill="rgba(17, 17, 22, 0.9)" stroke="var(--color--border)" strokeWidth="1" />
                    <text x="70" y="83" fill="var(--color--bone)" fontSize="8" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="600">ENTERPRISE APIs</text>

                    <rect x="20" y="102" width="100" height="28" rx="2" fill="rgba(17, 17, 22, 0.9)" stroke="var(--color--border)" strokeWidth="1" />
                    <text x="70" y="119" fill="var(--color--bone)" fontSize="8" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="600">RAG KNOWLEDGE</text>

                    <rect x="20" y="138" width="100" height="28" rx="2" fill="rgba(17, 17, 22, 0.9)" stroke="var(--color--border)" strokeWidth="1" />
                    <text x="70" y="155" fill="var(--color--bone)" fontSize="8" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="600">CUSTOM UI</text>
                </g>

                {/* Routing Tracks to Center MVP Engine */}
                <path d="M120 44H155V98H175" stroke="var(--color--border)" strokeWidth="1.2" fill="none" />
                <path d="M120 80H155V98H175" stroke="var(--color--border)" strokeWidth="1.2" fill="none" />
                <path d="M120 116H155V98H175" stroke="var(--color--border)" strokeWidth="1.2" fill="none" />
                <path d="M120 152H155V98H175" stroke="var(--color--border)" strokeWidth="1.2" fill="none" />

                {/* Center MVP Engine Box */}
                <rect x="175" y="66" width="90" height="66" rx="3" fill="rgba(17, 17, 22, 0.95)" stroke="var(--color--signal)" strokeWidth="1.2" />
                <rect x="180" y="71" width="80" height="56" rx="2" fill="rgba(55, 226, 132, 0.03)" />
                <text x="220" y="93" fill="var(--color--signal)" fontSize="9" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="700" letterSpacing="0.06em">USEFUL MVP</text>
                <text x="220" y="108" fill="var(--color--ash)" fontSize="7" fontFamily="var(--font--family-mono)" textAnchor="middle">[v1.0 OPERATIONAL]</text>

                {/* Pipeline to Live Testing */}
                <path d="M265 99H295" stroke="var(--color--signal)" strokeWidth="1.2" />
                <circle cx="0" cy="0" r="2.5" fill="var(--color--signal)">
                    <animateMotion dur="2s" repeatCount="indefinite" path="M265 99H295" keyTimes="0; 1" keySplines="0.2 0.8 0.2 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.15; 0.85; 1" dur="2s" repeatCount="indefinite" />
                </circle>

                {/* Right: Operator Testing Station */}
                <rect x="295" y="68" width="125" height="62" rx="2" fill="rgba(17, 17, 22, 0.95)" stroke="var(--color--border)" strokeWidth="1.2" />
                <text x="357" y="90" fill="var(--color--bone)" fontSize="8.5" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="700">USER VALIDATION</text>
                <text x="357" y="104" fill="var(--color--ash)" fontSize="7" fontFamily="var(--font--family-main)" textAnchor="middle">Tested on Real Work</text>
                <text x="357" y="117" fill="var(--color--signal)" fontSize="6.5" fontFamily="var(--font--family-mono)" textAnchor="middle">[PASS RATE: 99.1%]</text>

                {/* Rapid Feedback Loop Returning to Build */}
                <path d="M357 68V38H220V66" stroke="var(--color--signal)" strokeWidth="1" strokeDasharray="3 3" fill="none" />
                <text x="288" y="32" fill="var(--color--signal)" fontSize="6.5" fontFamily="var(--font--family-mono)" textAnchor="middle" fontWeight="700">RAPID FEEDBACK LOOP ↑</text>

                {/* Animated Packet traversing the Feedback Loop */}
                <circle cx="0" cy="0" r="2" fill="var(--color--signal)">
                    <animateMotion dur="3s" repeatCount="indefinite" path="M357 68V38H220V66" keyTimes="0; 1" keySplines="0.2 0.8 0.2 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.15; 0.85; 1" dur="3s" repeatCount="indefinite" />
                </circle>

                {/* Bottom Status Banner */}
                <rect x="120" y="195" width="200" height="20" rx="2" fill="rgba(55, 226, 132, 0.05)" stroke="rgba(55, 226, 132, 0.2)" />
                <text x="220" y="208" fill="var(--color--signal)" fontSize="7" fontFamily="var(--font--family-mono)" textAnchor="middle" letterSpacing="0.06em">TESTED IN WEEKS // CONTINUOUS FEEDBACK</text>
            </svg>
        )
    },
    {
        id: 'adopt',
        num: '05',
        name: 'Adopt',
        lead: 'A system that nobody trusts is not a successful implementation.',
        body: 'We provide role-specific training, simple guidance and structured support so employees understand what the system does, when to use it and when human judgement must take over.',
        insight: 'Clear operational boundaries so teams know exactly when to leverage automation and when human judgement must take over.',
        svg: (
            <svg width="100%" height="100%" viewBox="0 0 440 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Confidence Threshold Analyzer and Human Judgement Handover Protocol">
                {/* Background Blueprint Grid */}
                <path d="M15 55H425M15 115H425M15 175H425" stroke="rgba(240, 237, 232, 0.04)" strokeWidth="1" strokeDasharray="4 4" />

                {/* Left Stream 1: AI Automation Engine */}
                <rect x="20" y="40" width="105" height="36" rx="2" fill="rgba(17, 17, 22, 0.9)" stroke="var(--color--border)" strokeWidth="1.2" />
                <text x="72" y="58" fill="var(--color--bone)" fontSize="8.5" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="600">AI WORKFLOW</text>
                <text x="72" y="69" fill="var(--color--ash)" fontSize="6.5" fontFamily="var(--font--family-mono)" textAnchor="middle">[ROUTINE TASKS]</text>

                {/* Left Stream 2: Human Workforce Experts */}
                <rect x="20" y="132" width="105" height="36" rx="2" fill="rgba(17, 17, 22, 0.9)" stroke="var(--color--signal)" strokeWidth="1.2" />
                <text x="72" y="150" fill="var(--color--signal)" fontSize="8.5" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="700">TEAM EXPERTS</text>
                <text x="72" y="161" fill="var(--color--bone)" fontSize="6.5" fontFamily="var(--font--family-mono)" textAnchor="middle">[ROLE-TRAINED]</text>

                {/* Pathways to Central Protocol Hub */}
                <path d="M125 58H180" stroke="var(--color--border)" strokeWidth="1.2" />
                <path d="M125 150H180" stroke="var(--color--signal)" strokeWidth="1.2" />

                {/* Central Protocol & Confidence Engine */}
                <rect x="180" y="30" width="115" height="150" rx="3" fill="rgba(17, 17, 22, 0.95)" stroke="var(--color--border)" strokeWidth="1.2" />
                <text x="237" y="48" fill="var(--color--bone)" fontSize="8.5" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="700">JUDGEMENT GATE</text>

                {/* Path A: High Confidence -> Automated Pass */}
                <rect x="190" y="60" width="95" height="32" rx="1" fill="rgba(240, 237, 232, 0.04)" stroke="var(--color--border)" strokeWidth="1" />
                <text x="237" y="74" fill="var(--color--bone)" fontSize="7" fontFamily="var(--font--family-main)" textAnchor="middle">High Confidence (98%+)</text>
                <text x="237" y="85" fill="var(--color--ash)" fontSize="6" fontFamily="var(--font--family-mono)" textAnchor="middle">AUTO EXECUTION</text>

                {/* Path B: High Stakes / Ambiguous -> Human Escalation */}
                <rect x="190" y="104" width="95" height="48" rx="1" fill="rgba(55, 226, 132, 0.06)" stroke="var(--color--signal)" strokeWidth="1.2" />
                <text x="237" y="120" fill="var(--color--signal)" fontSize="7.5" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="700">HUMAN TAKEOVER</text>
                <text x="237" y="133" fill="var(--color--bone)" fontSize="6.5" fontFamily="var(--font--family-main)" textAnchor="middle">Nuance / High Stakes</text>
                <text x="237" y="144" fill="var(--color--ash)" fontSize="6" fontFamily="var(--font--family-mono)" textAnchor="middle">FINAL ACCOUNTABILITY</text>

                {/* Conduits to Final Trusted Result */}
                <path d="M285 76H310V105H325" stroke="var(--color--border)" strokeWidth="1.2" fill="none" />
                <path d="M285 128H310V105H325" stroke="var(--color--signal)" strokeWidth="1.2" fill="none" />

                {/* Animated Flow into Outcome */}
                <circle cx="0" cy="0" r="2.5" fill="var(--color--signal)">
                    <animateMotion dur="2.4s" repeatCount="indefinite" path="M125 150H180V128H285H310V105H325" keyTimes="0; 1" keySplines="0.2 0.8 0.2 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 1; 0" keyTimes="0; 0.15; 0.5; 0.85; 1" dur="2.4s" repeatCount="indefinite" />
                </circle>

                {/* Right Final Output Hub */}
                <rect x="325" y="80" width="95" height="50" rx="2" fill="rgba(17, 17, 22, 0.95)" stroke="var(--color--signal)" strokeWidth="1.2" />
                <text x="372" y="103" fill="var(--color--signal)" fontSize="9" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="700">TRUSTED</text>
                <text x="372" y="117" fill="var(--color--bone)" fontSize="8" fontFamily="var(--font--family-main)" textAnchor="middle">OUTCOME</text>

                {/* Bottom Status Banner */}
                <rect x="120" y="195" width="200" height="20" rx="2" fill="rgba(55, 226, 132, 0.05)" stroke="rgba(55, 226, 132, 0.2)" />
                <text x="220" y="208" fill="var(--color--signal)" fontSize="7" fontFamily="var(--font--family-mono)" textAnchor="middle" letterSpacing="0.06em">HUMAN ACCOUNTABILITY PRESERVED</text>
            </svg>
        )
    },
    {
        id: 'measure',
        num: '06',
        name: 'Measure',
        lead: 'We compare performance against the agreed baseline.',
        body: 'Measures can include time saved, turnaround time, completion rates, correction rates, adoption, customer outcomes and financial return. The evidence then determines whether the system should be expanded, changed or stopped.',
        insight: 'The evidence determines whether the system should be expanded, changed or stopped — no spend without proven ROI.',
        svg: (
            <svg width="100%" height="100%" viewBox="0 0 440 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Quantitative Baseline Measurement and Evidence-Driven Expansion Engine">
                {/* Background Blueprint Grid */}
                <path d="M15 55H425M15 115H425M15 175H425" stroke="rgba(240, 237, 232, 0.04)" strokeWidth="1" strokeDasharray="4 4" />

                {/* Left: Baseline vs Current Verified Performance Delta */}
                <rect x="20" y="25" width="140" height="155" rx="2" fill="rgba(17, 17, 22, 0.95)" stroke="var(--color--border)" strokeWidth="1.2" />
                <text x="90" y="44" fill="var(--color--bone)" fontSize="9" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="700">PERFORMANCE DELTA</text>

                {/* Metric 1: Turnaround Speed */}
                <text x="32" y="65" fill="var(--color--ash)" fontSize="7.5" fontFamily="var(--font--family-main)">Turnaround Time</text>
                <text x="148" y="65" fill="var(--color--signal)" fontSize="8.5" fontFamily="var(--font--family-mono)" textAnchor="end" fontWeight="700">-84%</text>
                <rect x="32" y="71" width="116" height="5" rx="1" fill="rgba(240, 237, 232, 0.06)" />
                <rect x="32" y="71" width="98" height="5" rx="1" fill="var(--color--signal)" />

                {/* Metric 2: Error Reduction */}
                <text x="32" y="98" fill="var(--color--ash)" fontSize="7.5" fontFamily="var(--font--family-main)">Correction Rate</text>
                <text x="148" y="98" fill="var(--color--signal)" fontSize="8.5" fontFamily="var(--font--family-mono)" textAnchor="end" fontWeight="700">-91%</text>
                <rect x="32" y="104" width="116" height="5" rx="1" fill="rgba(240, 237, 232, 0.06)" />
                <rect x="32" y="104" width="106" height="5" rx="1" fill="var(--color--signal)" />

                {/* Metric 3: Commercial ROI Multiplier */}
                <text x="32" y="131" fill="var(--color--ash)" fontSize="7.5" fontFamily="var(--font--family-main)">Commercial ROI</text>
                <text x="148" y="131" fill="var(--color--signal)" fontSize="8.5" fontFamily="var(--font--family-mono)" textAnchor="end" fontWeight="700">+4.8x</text>
                <rect x="32" y="137" width="116" height="5" rx="1" fill="rgba(240, 237, 232, 0.06)" />
                <rect x="32" y="137" width="92" height="5" rx="1" fill="var(--color--signal)" />

                <text x="90" y="165" fill="var(--color--ash)" fontSize="6.5" fontFamily="var(--font--family-mono)" textAnchor="middle">BASELINE: 100% VERIFIED</text>

                {/* Pathway into Decision Gateway */}
                <path d="M160 102H185" stroke="var(--color--signal)" strokeWidth="1.2" />

                {/* Center Evidence Evaluation Gateway */}
                <rect x="185" y="60" width="80" height="84" rx="3" fill="rgba(17, 17, 22, 0.95)" stroke="var(--color--signal)" strokeWidth="1.2" />
                <circle cx="225" cy="90" r="14" stroke="var(--color--signal)" strokeWidth="1" strokeDasharray="3 3" opacity="0.6">
                    <animateTransform attributeName="transform" type="rotate" from="0 225 90" to="360 225 90" dur="10s" repeatCount="indefinite" />
                </circle>
                <circle cx="225" cy="90" r="3.5" fill="var(--color--signal)" />
                <text x="225" y="118" fill="var(--color--signal)" fontSize="7.5" fontFamily="var(--font--family-mono)" textAnchor="middle" fontWeight="700">EVIDENCE GATE</text>

                {/* 3 Outcome Branches */}
                <path d="M265 80H290V48H305" stroke="var(--color--signal)" strokeWidth="1.2" fill="none" />
                <path d="M265 102H305" stroke="var(--color--border)" strokeWidth="1.2" fill="none" />
                <path d="M265 124H290V156H305" stroke="var(--color--border)" strokeWidth="1.2" fill="none" />

                {/* Branch 1: EXPAND (Primary Evidence-Backed Result) */}
                <rect x="305" y="34" width="115" height="30" rx="2" fill="rgba(55, 226, 132, 0.08)" stroke="var(--color--signal)" strokeWidth="1.2" />
                <text x="362" y="53" fill="var(--color--signal)" fontSize="8.5" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="700" letterSpacing="0.06em">EXPAND [94% ROI]</text>

                {/* Branch 2: OPTIMISE */}
                <rect x="305" y="87" width="115" height="30" rx="2" fill="rgba(17, 17, 22, 0.9)" stroke="var(--color--border)" strokeWidth="1" />
                <text x="362" y="106" fill="var(--color--bone)" fontSize="8" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="600">OPTIMISE</text>

                {/* Branch 3: SUNSET / STOP */}
                <rect x="305" y="141" width="115" height="30" rx="2" fill="rgba(17, 17, 22, 0.9)" stroke="var(--color--border)" strokeWidth="1" />
                <text x="362" y="160" fill="var(--color--ash)" fontSize="8" fontFamily="var(--font--family-main)" textAnchor="middle" fontWeight="600">STOP / SUNSET</text>

                {/* Animated Decision Pulse moving straight into EXPAND */}
                <circle cx="0" cy="0" r="2.5" fill="var(--color--signal)">
                    <animateMotion dur="2.2s" repeatCount="indefinite" path="M160 102H185H265H290V48H305" keyTimes="0; 1" keySplines="0.2 0.8 0.2 1" calcMode="spline" />
                    <animate attributeName="opacity" values="0; 1; 1; 1; 0" keyTimes="0; 0.15; 0.5; 0.85; 1" dur="2.2s" repeatCount="indefinite" />
                </circle>

                {/* Bottom Status Banner */}
                <rect x="120" y="195" width="200" height="20" rx="2" fill="rgba(55, 226, 132, 0.05)" stroke="rgba(55, 226, 132, 0.2)" />
                <text x="220" y="208" fill="var(--color--signal)" fontSize="7" fontFamily="var(--font--family-mono)" textAnchor="middle" letterSpacing="0.06em">EVIDENCE DETERMINES SCALE OR STOP</text>
            </svg>
        )
    }
];

const PRINCIPLES = [
    {
        num: '01',
        title: 'Business problem before technology',
        desc: 'We start with commercial realities and operational bottlenecks before selecting platforms or writing code.'
    },
    {
        num: '02',
        title: 'Small useful pilots before wide rollouts',
        desc: 'We prove value rapidly on real work with the smallest useful version of a system before expanding.'
    },
    {
        num: '03',
        title: 'Client-owned systems wherever practical',
        desc: 'You retain complete ownership and sovereignty of your architecture, knowledge bases, and workflows.'
    },
    {
        num: '04',
        title: 'Human accountability for important decisions',
        desc: 'AI augments velocity and precision without removing human responsibility and escalation routes.'
    },
    {
        num: '05',
        title: 'Clear documentation and handover',
        desc: 'Comprehensive architectural blueprints and structured training so internal teams operate with confidence.'
    },
    {
        num: '06',
        title: 'Vendor-neutral recommendations',
        desc: 'We recommend tools and models based purely on technical fit and total cost of ownership.'
    },
    {
        num: '07',
        title: 'Measurable outcomes from the start',
        desc: 'Every project begins with agreed quantitative baseline metrics and continuous verification.'
    }
];

export default function ApproachFramework() {
    const sectionRef = useRef(null);
    const stageContentRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const activeStage = STAGES[activeIndex];

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Heading SplitText animation
            const headingWords = sectionRef.current?.querySelectorAll('[data-split-heading] [data-split-word]');
            if (headingWords?.length) {
                gsap.fromTo(
                    headingWords,
                    { yPercent: 105 },
                    {
                        yPercent: 0,
                        duration: 0.8,
                        stagger: 0.035,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top 80%',
                            toggleActions: 'play none none none'
                        }
                    }
                );
            }

            // Tabs entrance
            gsap.fromTo(
                '.approach_tab_strip',
                { y: 16, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.approach_tab_strip',
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                }
            );

            // Active stage viewport initial reveal
            gsap.fromTo(
                '.approach_tab_panel',
                { y: 24, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.approach_tab_viewport',
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    }
                }
            );

            // Principles Cards Stagger Entrance
            gsap.fromTo(
                '.approach_principle_item',
                { y: 20, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.5,
                    stagger: 0.06,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.approach_principles_list',
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                }
            );

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // Smooth tab transition handler
    const handleTabClick = (index) => {
        if (index === activeIndex) return;

        if (stageContentRef.current) {
            gsap.to(stageContentRef.current, {
                opacity: 0,
                y: -6,
                duration: 0.15,
                ease: 'power2.in',
                onComplete: () => {
                    setActiveIndex(index);
                    gsap.fromTo(
                        stageContentRef.current,
                        { opacity: 0, y: 10 },
                        { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out' }
                    );
                }
            });
        } else {
            setActiveIndex(index);
        }
    };

    return (
        <section className="section_approach_framework padding-global padding-section-large" id="framework" ref={sectionRef} aria-label="6-Stage Implementation Framework & Principles">
            <div className="container-large">

                {/* ── Section Header ────────────────────────────────────────── */}
                <div className="approach_framework_header">
                    <div className="subheadline is-signal">OUR 6-STAGE METHODOLOGY</div>
                    <h2 className="heading-display approach_framework_heading" data-split-heading>
                        <span className="hero_line">
                            <SplitText mode="words">From Opportunity</SplitText>
                        </span>
                        <span className="hero_line hero_line--signal">
                            <SplitText mode="words">To Everyday Operational Use.</SplitText>
                        </span>
                    </h2>
                    <p className="approach_framework_intro">
                        Successful AI implementation is not a single software purchase. It is a sequence of commercial, operational, and human decisions designed to build systems your organisation can trust, govern, and measure every day.
                    </p>
                </div>

                {/* ── Sleek Minimal Tab Switcher ────────────────────────────── */}
                <div className="approach_tab_strip_wrapper">
                    <div className="approach_tab_strip" role="tablist" aria-label="Delivery Stages">
                        {STAGES.map((stage, idx) => {
                            const isActive = idx === activeIndex;
                            return (
                                <button
                                    key={stage.id}
                                    role="tab"
                                    type="button"
                                    aria-selected={isActive}
                                    className={`approach_tab_button ${isActive ? 'is-active' : ''}`}
                                    onClick={() => handleTabClick(idx)}
                                >
                                    <span className="approach_tab_num">{stage.num}</span>
                                    <span className="approach_tab_name">{stage.name}</span>
                                    {isActive && <span className="approach_tab_active_indicator" />}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* ── Minimal Active Stage Panel ───────────────────────────── */}
                <div className="approach_tab_viewport">
                    <div
                        className="approach_tab_panel"
                        ref={stageContentRef}
                        role="tabpanel"
                        aria-labelledby={`tab-${activeStage.id}`}
                    >
                        {/* 2-Column Minimal Layout */}
                        <div className="approach_panel_layout">
                            
                            {/* Left Content */}
                            <div className="approach_panel_content">
                                <div className="approach_panel_header">
                                    <h3 className="approach_panel_title">{activeStage.name}</h3>
                                </div>
                                
                                <p className="approach_panel_lead">
                                    {activeStage.lead}
                                </p>
                                
                                <p className="approach_panel_body">
                                    {activeStage.body}
                                </p>

                                {activeStage.insight && (
                                    <div className="approach_panel_insight">
                                        <p>{activeStage.insight}</p>
                                    </div>
                                )}
                            </div>

                            {/* Right Blueprint Canvas */}
                            <div className="approach_panel_visual">
                                <div className="approach_visual_box">
                                    {activeStage.svg}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* ── Implementation Principles Section ────────────────────── */}
                <div className="approach_principles_section" id="principles">
                    <div className="approach_principles_header">
                        <div className="subheadline is-signal">CORE VALUES & STANDARDS</div>
                        <h3 className="heading-display approach_principles_title" data-split-heading>
                            <span className="hero_line">Our implementation</span>
                            <span className="hero_line hero_line--signal">principles.</span>
                        </h3>
                    </div>

                    <div className="approach_principles_list">
                        {PRINCIPLES.map((principle) => (
                            <div key={principle.num} className="approach_principle_item">
                                <span className="approach_principle_index">{principle.num}</span>
                                <div className="approach_principle_body">
                                    <h4 className="approach_principle_name">{principle.title}</h4>
                                    <p className="approach_principle_text">{principle.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── A Practical First Step Action Card ───────────────────── */}
                <div className="approach_first_step_card" id="first-step">
                    <div className="approach_first_step_layout">
                        <div className="approach_first_step_content">
                            <div className="subheadline is-signal">A PRACTICAL FIRST STEP</div>
                            <h3 className="approach_first_step_title">
                                Start With Evidence, Not Speculation.
                            </h3>
                            <p className="approach_first_step_desc">
                                An AI Readiness Audit gives you the evidence needed to prioritise, budget and move forward with confidence.
                            </p>
                        </div>

                        <div className="approach_first_step_action">
                            <a href="/ai-readiness-audit" className="button approach_first_step_btn">
                                <span className="button_text">Explore the AI Readiness Audit</span>
                                <svg className="button_icon" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <path d="M2.91667 7H11.0833" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M7 2.91667L11.0833 7L7 11.0833" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
