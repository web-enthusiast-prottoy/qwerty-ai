'use client';

import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CAPABILITIES = [
    {
        num: '01',
        title: 'AI Strategy & Readiness',
        desc: 'Find the AI opportunities most likely to reduce costs, improve performance or create capacity across your organisation.',
        linkText: 'Explore AI strategy',
        href: '#strategy'
    },
    {
        num: '02',
        title: 'Workflow Automation',
        desc: 'Replace repetitive, disconnected processes with intelligent workflows built around the tools your teams already use.',
        linkText: 'Explore workflow automation',
        href: '#automation'
    },
    {
        num: '03',
        title: 'AI Assistants & Agents',
        desc: 'Deploy secure assistants that can research, organise, draft, respond and take approved actions across your business.',
        linkText: 'Explore AI assistants',
        href: '#assistants'
    },
    {
        num: '04',
        title: 'Knowledge Systems',
        desc: 'Turn scattered documents, policies and internal expertise into a reliable source of answers for your team.',
        linkText: 'Explore knowledge systems',
        href: '#knowledge'
    },
    {
        num: '05',
        title: 'Training & Adoption',
        desc: 'Give employees the confidence, judgement and role-specific skills they need to use AI effectively.',
        linkText: 'Explore AI training',
        href: '#training'
    },
    {
        num: '06',
        title: 'Governance & Support',
        desc: 'Put clear policies, human oversight and ongoing monitoring around every AI system you introduce.',
        linkText: 'Explore AI governance',
        href: '#governance'
    }
];

export default function ServicesPlaceholder() {
    const [activeIndex, setActiveIndex] = useState(0);
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Heading entry
            gsap.fromTo(
                '.capabilities_intro > *',
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.capabilities_intro',
                        start: 'top 85%'
                    }
                }
            );

            // Cards entry
            gsap.fromTo(
                '.capability_card',
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.capabilities_grid',
                        start: 'top 85%'
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // SVG ANIMATIONS FOR EACH CATEGORY
    const renderAnimation = (index, isMobile = false) => {
        const idPrefix = isMobile ? 'mob-' : 'desk-';
        switch (index) {
            case 0: // AI Strategy & Readiness (Scanner Grid)
                return (
                    <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
                        {/* Grid lines */}
                        <g opacity="0.12">
                            <line x1="50" y1="0" x2="50" y2="400" stroke="#f0ede8" strokeWidth="1" />
                            <line x1="150" y1="0" x2="150" y2="400" stroke="#f0ede8" strokeWidth="1" />
                            <line x1="250" y1="0" x2="250" y2="400" stroke="#f0ede8" strokeWidth="1" />
                            <line x1="350" y1="0" x2="350" y2="400" stroke="#f0ede8" strokeWidth="1" />
                            <line x1="0" y1="100" x2="400" y2="100" stroke="#f0ede8" strokeWidth="1" />
                            <line x1="0" y1="200" x2="400" y2="200" stroke="#f0ede8" strokeWidth="1" />
                            <line x1="0" y1="300" x2="400" y2="300" stroke="#f0ede8" strokeWidth="1" />
                        </g>

                        {/* Connection Network (Perfect Alignment) */}
                        <path d="M50 200 L150 100 L250 300 L350 200" stroke="#7a7a8a" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.4" />
                        
                        {/* Glowing/Flowing Path (Direct Node to Node) */}
                        <path d="M150 100 L350 200 L250 300" stroke="#c8ff00" strokeWidth="2" strokeDasharray="6 6" opacity="0.9">
                            <animate attributeName="stroke-dashoffset" values="48;0" dur="2s" repeatCount="indefinite" />
                        </path>

                        {/* Scanner Beam */}
                        <rect x="0" y="0" width="400" height="4" fill="#c8ff00" opacity="0.75">
                            <animate attributeName="y" values="-10; 410; -10" dur="4s" repeatCount="indefinite" />
                        </rect>

                        {/* Nodes */}
                        <g>
                            {/* Node 1: Legacy (Muted) */}
                            <circle cx="50" cy="200" r="6" fill="#7a7a8a" />
                            <circle cx="50" cy="200" r="10" stroke="#7a7a8a" strokeWidth="1" opacity="0.3" />
                            <text x="50" y="175" fill="#7a7a8a" fontFamily="var(--font--family-mono)" fontSize="9" fontWeight="500" letterSpacing="0.1em" textAnchor="middle">LEGACY</text>

                            {/* Node 2: Cost Reduction (Active) */}
                            <circle cx="150" cy="100" r="6" fill="#c8ff00" />
                            <circle cx="150" cy="100" r="14" stroke="#c8ff00" strokeWidth="1.5" opacity="0.4">
                                <animate attributeName="r" values="6;22;6" dur="3s" repeatCount="indefinite" />
                                <animate attributeName="opacity" values="0.6;0;0.6" dur="3s" repeatCount="indefinite" />
                            </circle>
                            <text x="150" y="72" fill="#f0ede8" fontFamily="var(--font--family-mono)" fontSize="9" fontWeight="500" letterSpacing="0.1em" textAnchor="middle">COST REDUCTION</text>

                            {/* Node 3: Capacity (Muted) */}
                            <circle cx="250" cy="300" r="6" fill="#7a7a8a" />
                            <circle cx="250" cy="300" r="10" stroke="#7a7a8a" strokeWidth="1" opacity="0.3" />
                            <text x="250" y="325" fill="#7a7a8a" fontFamily="var(--font--family-mono)" fontSize="9" fontWeight="500" letterSpacing="0.1em" textAnchor="middle">CAPACITY</text>

                            {/* Node 4: Performance (Active) */}
                            <circle cx="350" cy="200" r="6" fill="#c8ff00" />
                            <circle cx="350" cy="200" r="14" stroke="#c8ff00" strokeWidth="1.5" opacity="0.4">
                                <animate attributeName="r" values="6;22;6" dur="3s" repeatCount="indefinite" style={{ animationDelay: '1.5s' }} />
                                <animate attributeName="opacity" values="0.6;0;0.6" dur="3s" repeatCount="indefinite" style={{ animationDelay: '1.5s' }} />
                            </circle>
                            <text x="350" y="172" fill="#f0ede8" fontFamily="var(--font--family-mono)" fontSize="9" fontWeight="500" letterSpacing="0.1em" textAnchor="middle">PERFORMANCE</text>
                        </g>
                    </svg>
                );
            case 1: // Workflow Automation (Connected Tools)
                return (
                    <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
                        {/* Connecting paths (Perfect node-to-node coordinates) */}
                        <path d="M100 115 L200 210" stroke="#c8ff00" strokeWidth="2" strokeDasharray="5 5">
                            <animate attributeName="stroke-dashoffset" values="40;0" dur="2s" repeatCount="indefinite" />
                        </path>
                        <path d="M300 115 L200 210" stroke="#c8ff00" strokeWidth="2" strokeDasharray="5 5">
                            <animate attributeName="stroke-dashoffset" values="40;0" dur="2s" repeatCount="indefinite" />
                        </path>
                        <path d="M200 305 L200 210" stroke="#c8ff00" strokeWidth="2" strokeDasharray="5 5">
                            <animate attributeName="stroke-dashoffset" values="0;40" dur="2s" repeatCount="indefinite" />
                        </path>

                        {/* Tool Node 1: Email */}
                        <g transform="translate(70, 90)">
                            <animateTransform attributeName="transform" type="translate" values="70 90; 70 85; 70 90" dur="4s" repeatCount="indefinite" />
                            <rect x="0" y="0" width="60" height="50" fill="#111116" stroke="#7a7a8a" strokeWidth="1.5" />
                            <path d="M10 15 L30 28 L50 15" stroke="#f0ede8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <rect x="10" y="30" width="40" height="1" fill="#7a7a8a" opacity="0.5" />
                            <rect x="10" y="36" width="25" height="1" fill="#7a7a8a" opacity="0.5" />
                            <text x="30" y="68" fill="#7a7a8a" fontFamily="var(--font--family-mono)" fontSize="9" fontWeight="500" letterSpacing="0.05em" textAnchor="middle">EMAIL</text>
                        </g>

                        {/* Tool Node 2: Database */}
                        <g transform="translate(270, 90)">
                            <animateTransform attributeName="transform" type="translate" values="270 90; 270 95; 270 90" dur="4.2s" repeatCount="indefinite" />
                            <rect x="0" y="0" width="60" height="50" fill="#111116" stroke="#7a7a8a" strokeWidth="1.5" />
                            <ellipse cx="30" cy="15" rx="16" ry="5" stroke="#f0ede8" strokeWidth="1.5" />
                            <path d="M14 15 V25 C14 30 46 30 46 25 V15" stroke="#f0ede8" strokeWidth="1.5" />
                            <path d="M14 25 V35 C14 40 46 40 46 35 V25" stroke="#f0ede8" strokeWidth="1.5" />
                            <text x="30" y="68" fill="#7a7a8a" fontFamily="var(--font--family-mono)" fontSize="9" fontWeight="500" letterSpacing="0.05em" textAnchor="middle">CRM DB</text>
                        </g>

                        {/* Tool Node 3: Spreadsheet */}
                        <g transform="translate(170, 280)">
                            <animateTransform attributeName="transform" type="translate" values="170 280; 175 280; 170 280" dur="4.5s" repeatCount="indefinite" />
                            <rect x="0" y="0" width="60" height="50" fill="#111116" stroke="#7a7a8a" strokeWidth="1.5" />
                            <line x1="12" y1="15" x2="48" y2="15" stroke="#f0ede8" strokeWidth="1" opacity="0.6" />
                            <line x1="12" y1="25" x2="48" y2="25" stroke="#f0ede8" strokeWidth="1" opacity="0.6" />
                            <line x1="12" y1="35" x2="48" y2="35" stroke="#f0ede8" strokeWidth="1" opacity="0.6" />
                            <line x1="24" y1="10" x2="24" y2="40" stroke="#f0ede8" strokeWidth="1" opacity="0.3" />
                            <line x1="36" y1="10" x2="36" y2="40" stroke="#f0ede8" strokeWidth="1" opacity="0.3" />
                            <text x="30" y="68" fill="#7a7a8a" fontFamily="var(--font--family-mono)" fontSize="9" fontWeight="500" letterSpacing="0.05em" textAnchor="middle">SHEET</text>
                        </g>

                        {/* Central Automation Hub (Perfect Center) */}
                        <g transform="translate(170, 180)">
                            <rect x="0" y="0" width="60" height="60" fill="#111116" stroke="#c8ff00" strokeWidth="1.5" />
                            <circle cx="30" cy="30" r="14" stroke="#c8ff00" strokeWidth="1" opacity="0.2">
                                <animate attributeName="r" values="14;24;14" dur="2s" repeatCount="indefinite" />
                                <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite" />
                            </circle>
                            <circle cx="30" cy="30" r="6" fill="#c8ff00" />
                            <polygon points="30,16 34,26 44,30 34,34 30,44 26,34 16,30 26,26" fill="#c8ff00">
                                <animateTransform attributeName="transform" type="rotate" from="0 30 30" to="360 30 30" dur="10s" repeatCount="indefinite" />
                            </polygon>
                            <text x="30" y="-10" fill="#c8ff00" fontFamily="var(--font--family-mono)" fontSize="9" fontWeight="500" letterSpacing="0.05em" textAnchor="middle">AUTOMATOR</text>
                        </g>
                    </svg>
                );
            case 2: // AI Assistants & Agents (Visual Neural Core & Action Triggers)
                return (
                    <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
                        {/* Perfect Center Core */}
                        <circle cx="200" cy="200" r="30" stroke="#c8ff00" strokeWidth="1.5" opacity="0.4" />
                        <circle cx="200" cy="200" r="16" fill="#c8ff00" />
                        <circle cx="200" cy="200" r="16" stroke="#c8ff00" strokeWidth="2" opacity="0.4">
                            <animate attributeName="r" values="16;45;16" dur="3s" repeatCount="indefinite" />
                            <animate attributeName="opacity" values="0.6;0;0.6" dur="3s" repeatCount="indefinite" />
                        </circle>

                        {/* Neural Node Paths */}
                        <path d="M200 200 L90 110 M200 200 L310 110 M200 200 L90 290 M200 200 L310 290" stroke="#7a7a8a" strokeWidth="1.5" opacity="0.4" strokeDasharray="3 3" />
                        
                        {/* Active Sequence Flows */}
                        <path d="M200 200 L90 110" stroke="#c8ff00" strokeWidth="2" strokeDasharray="6 6">
                            <animate attributeName="stroke-dashoffset" values="30;0" dur="1.5s" repeatCount="indefinite" />
                            <animate attributeName="opacity" values="0.2;1;0.2" dur="6s" repeatCount="indefinite" />
                        </path>
                        <path d="M200 200 L310 110" stroke="#c8ff00" strokeWidth="2" strokeDasharray="6 6">
                            <animate attributeName="stroke-dashoffset" values="30;0" dur="1.5s" repeatCount="indefinite" />
                            <animate attributeName="opacity" values="0.2;1;0.2" dur="6s" begin="1.5s" repeatCount="indefinite" />
                        </path>
                        <path d="M200 200 L90 290" stroke="#c8ff00" strokeWidth="2" strokeDasharray="6 6">
                            <animate attributeName="stroke-dashoffset" values="30;0" dur="1.5s" repeatCount="indefinite" />
                            <animate attributeName="opacity" values="0.2;1;0.2" dur="6s" begin="3s" repeatCount="indefinite" />
                        </path>
                        <path d="M200 200 L310 290" stroke="#c8ff00" strokeWidth="2" strokeDasharray="6 6">
                            <animate attributeName="stroke-dashoffset" values="30;0" dur="1.5s" repeatCount="indefinite" />
                            <animate attributeName="opacity" values="0.2;1;0.2" dur="6s" begin="4.5s" repeatCount="indefinite" />
                        </path>

                        {/* Top-Left: Research */}
                        <g transform="translate(60, 80)">
                            <rect x="0" y="0" width="60" height="60" fill="#111116" stroke="#7a7a8a" strokeWidth="1.5" />
                            <circle cx="26" cy="26" r="8" stroke="#f0ede8" strokeWidth="1.5" />
                            <line x1="32" y1="32" x2="44" y2="44" stroke="#f0ede8" strokeWidth="1.5" strokeLinecap="round" />
                            <text x="30" y="78" fill="#7a7a8a" fontFamily="var(--font--family-mono)" fontSize="9" textAnchor="middle">RESEARCH</text>
                            <rect x="0" y="0" width="60" height="60" stroke="#c8ff00" strokeWidth="1.5" fill="none" opacity="0">
                                <animate attributeName="opacity" values="0;1;0" dur="6s" repeatCount="indefinite" />
                            </rect>
                        </g>

                        {/* Top-Right: Organize */}
                        <g transform="translate(280, 80)">
                            <rect x="0" y="0" width="60" height="60" fill="#111116" stroke="#7a7a8a" strokeWidth="1.5" />
                            <path d="M15 20 H25 L30 25 H45 V45 H15 Z" stroke="#f0ede8" strokeWidth="1.5" strokeLinejoin="round" />
                            <text x="30" y="78" fill="#7a7a8a" fontFamily="var(--font--family-mono)" fontSize="9" textAnchor="middle">ORGANIZE</text>
                            <rect x="0" y="0" width="60" height="60" stroke="#c8ff00" strokeWidth="1.5" fill="none" opacity="0">
                                <animate attributeName="opacity" values="0;1;0" dur="6s" begin="1.5s" repeatCount="indefinite" />
                            </rect>
                        </g>

                        {/* Bottom-Left: Draft */}
                        <g transform="translate(60, 260)">
                            <rect x="0" y="0" width="60" height="60" fill="#111116" stroke="#7a7a8a" strokeWidth="1.5" />
                            <path d="M18 42 H42 M22 34 L32 20 L38 26 L28 40 Z" stroke="#f0ede8" strokeWidth="1.5" strokeLinejoin="round" />
                            <text x="30" y="78" fill="#7a7a8a" fontFamily="var(--font--family-mono)" fontSize="9" textAnchor="middle">DRAFT</text>
                            <rect x="0" y="0" width="60" height="60" stroke="#c8ff00" strokeWidth="1.5" fill="none" opacity="0">
                                <animate attributeName="opacity" values="0;1;0" dur="6s" begin="3s" repeatCount="indefinite" />
                            </rect>
                        </g>

                        {/* Bottom-Right: Respond */}
                        <g transform="translate(280, 260)">
                            <rect x="0" y="0" width="60" height="60" fill="#111116" stroke="#7a7a8a" strokeWidth="1.5" />
                            <path d="M15 30 L25 40 L45 20" stroke="#f0ede8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <text x="30" y="78" fill="#7a7a8a" fontFamily="var(--font--family-mono)" fontSize="9" textAnchor="middle">RESPOND</text>
                            <rect x="0" y="0" width="60" height="60" stroke="#c8ff00" strokeWidth="1.5" fill="none" opacity="0">
                                <animate attributeName="opacity" values="0;1;0" dur="6s" begin="4.5s" repeatCount="indefinite" />
                            </rect>
                        </g>
                    </svg>
                );
            case 3: // Knowledge Systems (Data Convergence & Waves)
                return (
                    <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
                        {/* Scattered Doc Icons (Precisely mapped) */}
                        <g transform="translate(60, 80)">
                            <animateTransform attributeName="transform" type="translate" values="60 80; 60 75; 60 80" dur="5s" repeatCount="indefinite" />
                            <rect x="0" y="0" width="30" height="40" stroke="#f0ede8" strokeWidth="1.5" fill="#111116" />
                            <line x1="6" y1="12" x2="24" y2="12" stroke="#f0ede8" strokeWidth="1" opacity="0.6" />
                            <line x1="6" y1="20" x2="20" y2="20" stroke="#f0ede8" strokeWidth="1" opacity="0.6" />
                            <line x1="6" y1="28" x2="16" y2="28" stroke="#f0ede8" strokeWidth="1" opacity="0.6" />
                        </g>

                        <g transform="translate(310, 100)">
                            <animateTransform attributeName="transform" type="translate" values="310 100; 310 105; 310 100" dur="4.8s" repeatCount="indefinite" />
                            <rect x="0" y="0" width="30" height="40" stroke="#f0ede8" strokeWidth="1.5" fill="#111116" />
                            <line x1="6" y1="12" x2="24" y2="12" stroke="#f0ede8" strokeWidth="1" opacity="0.6" />
                            <line x1="6" y1="20" x2="24" y2="20" stroke="#f0ede8" strokeWidth="1" opacity="0.6" />
                            <line x1="6" y1="28" x2="14" y2="28" stroke="#f0ede8" strokeWidth="1" opacity="0.6" />
                        </g>

                        <g transform="translate(100, 280)">
                            <animateTransform attributeName="transform" type="translate" values="100 280; 95 280; 100 280" dur="5.2s" repeatCount="indefinite" />
                            <rect x="0" y="0" width="30" height="40" stroke="#f0ede8" strokeWidth="1.5" fill="#111116" />
                            <line x1="6" y1="12" x2="24" y2="12" stroke="#f0ede8" strokeWidth="1" opacity="0.6" />
                            <line x1="6" y1="20" x2="16" y2="20" stroke="#f0ede8" strokeWidth="1" opacity="0.6" />
                        </g>

                        {/* Convergence Flow Lines (Align with center x=200, y=200) */}
                        <path d="M75 120 C100 160, 140 180, 165 190" stroke="#7a7a8a" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.5" />
                        <path d="M75 120 C100 160, 140 180, 165 190" stroke="#c8ff00" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.8">
                            <animate attributeName="stroke-dashoffset" values="30;0" dur="2s" repeatCount="indefinite" />
                        </path>

                        <path d="M310 120 C280 160, 250 180, 235 190" stroke="#7a7a8a" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.5" />
                        <path d="M310 120 C280 160, 250 180, 235 190" stroke="#c8ff00" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.8">
                            <animate attributeName="stroke-dashoffset" values="30;0" dur="2.1s" repeatCount="indefinite" />
                        </path>

                        <path d="M130 300 C150 260, 170 230, 180 230" stroke="#7a7a8a" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.5" />
                        <path d="M130 300 C150 260, 170 230, 180 230" stroke="#c8ff00" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.8">
                            <animate attributeName="stroke-dashoffset" values="30;0" dur="1.9s" repeatCount="indefinite" />
                        </path>

                        {/* Central Secure Database (Perfect Center Center) */}
                        <circle cx="200" cy="200" r="50" stroke="#c8ff00" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.2" />
                        <circle cx="200" cy="200" r="10" stroke="#c8ff00" strokeWidth="1.5" className="animate-wave" />
                        <circle cx="200" cy="200" r="10" stroke="#c8ff00" strokeWidth="1.5" className="animate-wave" style={{ animationDelay: '1.5s' }} />

                        <g transform="translate(165, 170)">
                            <rect x="0" y="0" width="70" height="60" fill="#111116" stroke="#c8ff00" strokeWidth="1.5" />
                            <line x1="10" y1="15" x2="60" y2="15" stroke="#c8ff00" strokeWidth="2.5" />
                            <line x1="10" y1="30" x2="60" y2="30" stroke="#f0ede8" strokeWidth="1.5" opacity="0.4" />
                            <line x1="10" y1="45" x2="60" y2="45" stroke="#f0ede8" strokeWidth="1.5" opacity="0.4" />
                            <circle cx="15" cy="30" r="2" fill="#c8ff00">
                                <animate attributeName="opacity" values="0.2;1;0.2" dur="1s" repeatCount="indefinite" />
                            </circle>
                            <circle cx="15" cy="45" r="2" fill="#c8ff00">
                                <animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" repeatCount="indefinite" />
                            </circle>
                        </g>

                        <text x="200" y="262" fill="#f0ede8" fontFamily="var(--font--family-mono)" fontSize="9" fontWeight="500" letterSpacing="0.05em" textAnchor="middle">KNOWLEDGE ENGINE</text>
                    </svg>
                );
            case 4: // Training & Adoption (Adoption Gauge)
                return (
                    <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
                        {/* Radial Gauge (Concentric and Identical Arc) */}
                        <path d="M 100,240 A 100,100 0 0,1 300,240" stroke="#7a7a8a" strokeWidth="6" strokeLinecap="round" opacity="0.15" />
                        
                        {/* 84% Filled Arc from (100,240) to (300,240) using dashoffset to draw precisely 84% */}
                        <path d="M 100,240 A 100,100 0 0,1 300,240" stroke="#c8ff00" strokeWidth="8" strokeLinecap="round" strokeDasharray="314.16" strokeDashoffset="314.16">
                            <animate attributeName="stroke-dashoffset" values="314.16;50.2" dur="2s" fill="freeze" keyTimes="0;1" keySplines="0.16 1 0.3 1" calcMode="spline" />
                        </path>

                        {/* Central text / metrics */}
                        <text x="200" y="185" fill="#f0ede8" fontFamily="var(--font--family-main)" fontSize="34" fontWeight="300" textAnchor="middle">84%</text>
                        <text x="200" y="210" fill="#c8ff00" fontFamily="var(--font--family-mono)" fontSize="9" fontWeight="600" letterSpacing="0.2em" textAnchor="middle">ADOPTION RATE</text>
                        <text x="200" y="234" fill="#7a7a8a" fontFamily="var(--font--family-main)" fontSize="11" textAnchor="middle">ACTIVE CAPABILITY GAINED</text>

                        {/* Floating skills boxes (Adjusted positioning for perfect balance) */}
                        <g transform="translate(40, 90)">
                            <animateTransform attributeName="transform" type="translate" values="40 90; 40 85; 40 90" dur="4s" repeatCount="indefinite" />
                            <rect x="0" y="0" width="95" height="26" fill="#111116" stroke="#c8ff00" strokeWidth="1" />
                            <text x="47.5" y="16" fill="#f0ede8" fontFamily="var(--font--family-mono)" fontSize="9" textAnchor="middle">PROMPT ENG</text>
                        </g>

                        <g transform="translate(265, 80)">
                            <animateTransform attributeName="transform" type="translate" values="265 80; 265 85; 265 80" dur="4.5s" repeatCount="indefinite" />
                            <rect x="0" y="0" width="90" height="26" fill="#111116" stroke="#7a7a8a" strokeWidth="1" />
                            <text x="45" y="16" fill="#7a7a8a" fontFamily="var(--font--family-mono)" fontSize="9" textAnchor="middle">AI SECURITY</text>
                        </g>

                        <g transform="translate(265, 275)">
                            <animateTransform attributeName="transform" type="translate" values="265 275; 270 275; 265 275" dur="5s" repeatCount="indefinite" />
                            <rect x="0" y="0" width="85" height="26" fill="#111116" stroke="#c8ff00" strokeWidth="1" />
                            <text x="42.5" y="16" fill="#f0ede8" fontFamily="var(--font--family-mono)" fontSize="9" textAnchor="middle">WORKFLOWS</text>
                        </g>
                    </svg>
                );
            case 5: // Governance & Support (Shield & Compliance Audit)
                return (
                    <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
                        {/* Shield icon (Centered perfectly: x=200, y=145) */}
                        <g transform="translate(170, 70)">
                            <animateTransform attributeName="transform" type="translate" values="170 70; 170 65; 170 70" dur="5s" repeatCount="indefinite" />
                            <path d="M30 0 L60 12 V35 C60 55 30 70 30 70 C30 70 0 55 0 35 V12 L30 0 Z" fill="#111116" stroke="#c8ff00" strokeWidth="2.5" />
                            <path d="M18 32 L26 40 L42 22" stroke="#c8ff00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            <text x="30" y="85" fill="#f0ede8" fontFamily="var(--font--family-mono)" fontSize="9" fontWeight="500" letterSpacing="0.05em" textAnchor="middle">SECURE GUARD</text>
                        </g>

                        {/* Checklist (Centered underneath) */}
                        <g transform="translate(90, 195)" fontSize="9" fontFamily="var(--font--family-mono)" fill="#7a7a8a">
                            <g transform="translate(0, 0)">
                                <circle cx="5" cy="5" r="4" fill="#c8ff00" />
                                <text x="18" y="8" fill="#f0ede8" fontWeight="500" letterSpacing="0.02em">HUMAN OVERSIGHT ACTIVE</text>
                            </g>
                            <g transform="translate(0, 20)">
                                <circle cx="5" cy="5" r="4" fill="#c8ff00" />
                                <text x="18" y="8" fill="#f0ede8" fontWeight="500" letterSpacing="0.02em">MONITORING LOGS ACTIVE</text>
                            </g>
                            <g transform="translate(0, 40)">
                                <circle cx="5" cy="5" r="4" fill="#c8ff00" />
                                <text x="18" y="8" fill="#f0ede8" fontWeight="500" letterSpacing="0.02em">COMPLIANCE RULES PASSED</text>
                            </g>
                        </g>

                        {/* Label above the graph to prevent overlap */}
                        <text x="50" y="270" fill="#7a7a8a" fontFamily="var(--font--family-mono)" fontSize="8" letterSpacing="0.1em">REALTIME AUDIT FEED</text>

                        {/* Heartbeat sensor graph (Draw-in from left to right, 0 width to full) */}
                        <g transform="translate(50, 280)">
                            <rect x="0" y="0" width="300" height="50" fill="#111116" stroke="#7a7a8a" strokeWidth="1" opacity="0.15" />
                            
                            {/* Muted static reference heartbeat line */}
                            <path d="M 0 25 L 30 25 L 37 10 L 45 40 L 52 25 L 120 25 L 127 5 L 137 45 L 147 25 L 210 25 L 218 15 L 226 35 L 234 25 L 300 25" stroke="#7a7a8a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.15" />
                            
                            {/* Active drawing green heartbeat line (Draw-in) */}
                            <path d="M 0 25 L 30 25 L 37 10 L 45 40 L 52 25 L 120 25 L 127 5 L 137 45 L 147 25 L 210 25 L 218 15 L 226 35 L 234 25 L 300 25" stroke="#c8ff00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="425" strokeDashoffset="425">
                                <animate attributeName="stroke-dashoffset" values="425;0" dur="3.5s" repeatCount="indefinite" />
                            </path>
                        </g>
                    </svg>
                );
            default:
                return null;
        }
    };

    return (
        <section className="section_capabilities" id="services" ref={sectionRef}>
            <div className="padding-global">
                <div className="container-large">
                    <div className="padding-section-large">
                        <div className="capabilities_intro">
                            <h2 className="capabilities_heading">
                                What we build
                            </h2>
                            <p className="hero_text is-left-aligned">
                                AI should make work easier, faster and more valuable. We focus on systems your team can use, understand and measure.
                            </p>
                        </div>

                        <div className="capabilities_grid">
                            {/* Left List of Capabilities */}
                            <div className="capabilities_left">
                                {CAPABILITIES.map((cap, index) => (
                                    <div
                                        key={index}
                                        className={`capability_card ${activeIndex === index ? 'is-active' : ''}`}
                                        onMouseEnter={() => setActiveIndex(index)}
                                        onClick={() => setActiveIndex(index)}
                                    >
                                        <div className="capability_header">
                                            <div className="capability_title-group">
                                                <h3 className="capability_title">{cap.title}</h3>
                                            </div>
                                            <svg
                                                className="capability_arrow"
                                                width="16"
                                                height="16"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    d="M3.33334 8H12.6667"
                                                    stroke="currentColor"
                                                    strokeWidth="1.33333"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                                <path
                                                    d="M8 3.33334L12.6667 8L8 12.6667"
                                                    stroke="currentColor"
                                                    strokeWidth="1.33333"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </div>

                                        <div className="capability_content">
                                            <p className="capability_desc">{cap.desc}</p>
                                            <a href={cap.href} className="capability_link">
                                                <span>{cap.linkText}</span>
                                                <svg
                                                    width="12"
                                                    height="12"
                                                    viewBox="0 0 12 12"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <path
                                                        d="M2.5 6H9.5"
                                                        stroke="currentColor"
                                                        strokeWidth="1.2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                    <path
                                                        d="M6 2.5L9.5 6L6 9.5"
                                                        stroke="currentColor"
                                                        strokeWidth="1.2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            </a>
                                        </div>

                                        {/* Mobile Inline Animation container */}
                                        <div className="capability_mobile-animation">
                                            {renderAnimation(index, true)}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Right Sticky Animation Panel (Desktop only) */}
                            <div className="capabilities_right">
                                <div className="animation_canvas">
                                    {CAPABILITIES.map((_, index) => (
                                        <div
                                            key={index}
                                            className={`animation_scene ${activeIndex === index ? 'is-active' : ''}`}
                                        >
                                            {renderAnimation(index, false)}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
