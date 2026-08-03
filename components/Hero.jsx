'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

gsap.registerPlugin(ScrollTrigger);

/* ───────────────────────────────────────────────────────────────────────────
   SplitText — splits children into characters/words/lines wrapped in
   overflow:hidden masks for slick GSAP reveal animations.
   mode: 'chars' | 'words' | 'lines'
   ─────────────────────────────────────────────────────────────────────────── */
function SplitText({ children, mode = 'words', className = '', as: Tag = 'span', lineClass = '' }) {
    const text = typeof children === 'string' ? children : '';

    if (mode === 'chars') {
        return (
            <Tag className={className}>
                {text.split('').map((char, i) => (
                    <span key={i} className="split-mask">
                        <span className={`split-inner ${lineClass}`} data-split-char>
                            {char === ' ' ? '\u00A0' : char}
                        </span>
                    </span>
                ))}
            </Tag>
        );
    }

    if (mode === 'words') {
        const words = text.split(/(\s+)/); // keep spaces
        return (
            <Tag className={className}>
                {words.map((word, i) => {
                    if (/^\s+$/.test(word)) {
                        return <span key={i} className="split-space">&nbsp;</span>;
                    }
                    return (
                        <span key={i} className="split-mask">
                            <span className={`split-inner ${lineClass}`} data-split-word>
                                {word}
                            </span>
                        </span>
                    );
                })}
            </Tag>
        );
    }

    if (mode === 'lines') {
        const lines = text.split('\n');
        return (
            <Tag className={className}>
                {lines.map((line, i) => (
                    <span key={i} className="split-mask is-line">
                        <span className={`split-inner ${lineClass}`} data-split-line>
                            {line}
                        </span>
                    </span>
                ))}
            </Tag>
        );
    }

    return <Tag className={className}>{children}</Tag>;
}

/* ───────────────────────────────────────────────────────────────────────────
   ParticleField — Calm, steady particle dots using tsparticles
   ─────────────────────────────────────────────────────────────────────────── */
const initParticles = async (engine) => {
    await loadSlim(engine);
};

function ParticleField() {
    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}>
            <ParticlesProvider init={initParticles}>
                <Particles
                    id="tsparticles"
                    options={{
                        fullScreen: {
                            enable: false,
                        },
                        background: {
                            color: {
                                value: "transparent",
                            },
                        },
                        fpsLimit: 120,
                        particles: {
                            color: {
                                value: "#c8ff00",
                            },
                            links: {
                                enable: false, // No lines between pixels
                            },
                            move: {
                                direction: "none",
                                enable: true,
                                outModes: {
                                    default: "out",
                                },
                                random: true,
                                speed: 0.5,
                                straight: false,
                            },
                            number: {
                                density: {
                                    enable: true,
                                    area: 800,
                                },
                                value: 80,
                            },
                            opacity: {
                                value: { min: 0.05, max: 0.25 },
                                animation: {
                                    enable: true,
                                    speed: 0.5,
                                    sync: false
                                }
                            },
                            size: {
                                value: { min: 1.5, max: 3 },
                            },
                        },
                        detectRetina: true,
                    }}
                    style={{
                        position: 'absolute',
                        inset: 0,
                        zIndex: 1
                    }}
                />
            </ParticlesProvider>
        </div>
    );
}

export default function Hero() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const heroTl = gsap.timeline({
                defaults: { ease: 'power3.out' },
                delay: 0.6
            });

            /* ── Heading lines: word-by-word masked reveal ─────────────── */
            const headingWords = sectionRef.current?.querySelectorAll('[data-split-heading] [data-split-word]');
            if (headingWords?.length) {
                heroTl.fromTo(
                    headingWords,
                    { yPercent: 105 },
                    { yPercent: 0, duration: 0.9, stagger: 0.08, ease: 'power4.out' }
                );
            }

            /* ── Body text: word-by-word masked reveal ─────────────────── */
            const bodyWords = sectionRef.current?.querySelectorAll('[data-split-body] [data-split-word]');
            if (bodyWords?.length) {
                heroTl.fromTo(
                    bodyWords,
                    { yPercent: 110 },
                    { yPercent: 0, duration: 0.6, stagger: 0.02, ease: 'power3.out' },
                    '-=0.7'
                );
            }

            /* ── Buttons: simple fade-up ──────────────────────────────── */
            heroTl.fromTo(
                '.hero_actions',
                { y: 24, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6 },
                '-=0.5'
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <main className="main-wrapper" ref={sectionRef}>
            <section className="section_hero">
                <ParticleField />
                <div className="padding-global hero_content">
                    <div className="container-large">
                        <div className="padding-section-large">
                            <h1 className="heading-display hero_heading" data-split-heading>
                                <span className="hero_line">
                                    <SplitText mode="words">A.I THAT SAVES</SplitText>
                                </span>
                                <span className="hero_line hero_line--signal">
                                    <SplitText mode="words">YOUR BUSINESS</SplitText>
                                </span>
                                <span className="hero_line">
                                    <SplitText mode="words">TIME &amp; MONEY</SplitText>
                                </span>
                            </h1>
                            <p className="hero_text" data-split-body>
                                <SplitText mode="words">
                                    We help UK businesses use AI to save time, &amp; money. We improve how they work and get better results. From setup and training to ongoing support, qwertyAI makes AI simple, practical, safe &amp; secure.
                                </SplitText>
                            </p>
                            <div className="hero_actions" data-gsap-reveal>
                                <a href="#audit" className="button">
                                    <span className="button_text">BOOK AN AI READINESS AUDIT</span>
                                    <svg
                                        className="button_icon is-medium"
                                        width="14"
                                        height="14"
                                        viewBox="0 0 14 14"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M2.91667 7H11.0833"
                                            stroke="currentColor"
                                            strokeWidth="1.16667"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <path
                                            d="M7 2.91667L11.0833 7L7 11.0833"
                                            stroke="currentColor"
                                            strokeWidth="1.16667"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </a>
                                <a href="#services" className="button is-outline">
                                    <span className="button_text">EXPLORE OUR SERVICES</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
