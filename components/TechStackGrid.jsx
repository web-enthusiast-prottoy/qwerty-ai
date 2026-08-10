'use client';
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

// Enterprise integrations & AI stack
const TECH_STACK = [
    { name: 'OpenAI GPT-4o', color: '#10a37f', iconUrl: 'https://svgl.app/library/openai.svg' },
    { name: 'Anthropic Claude', color: '#d97757', iconUrl: 'https://cdn.simpleicons.org/anthropic/d97757' },
    { name: 'LangChain', color: '#f3f4f6', iconUrl: 'https://cdn.simpleicons.org/langchain/f3f4f6' },
    { name: 'Databricks', color: '#FF3621', iconUrl: 'https://cdn.simpleicons.org/databricks/FF3621' },
    { name: 'Pinecone', color: '#f8fafc', iconUrl: 'https://www.google.com/s2/favicons?sz=256&domain=pinecone.io' },
    { name: 'Salesforce', color: '#00a1e0', iconUrl: 'https://svgl.app/library/salesforce.svg' },
    { name: 'HubSpot', color: '#ff7a59', iconUrl: 'https://cdn.simpleicons.org/hubspot/ff7a59' },
    { name: 'PostgreSQL', color: '#336791', iconUrl: 'https://cdn.simpleicons.org/postgresql/336791' },
    { name: 'AWS', color: '#ff9900', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg' },
    { name: 'Azure', color: '#0089d6', iconUrl: 'https://svgl.app/library/azure.svg' },
    { name: 'Vercel', color: '#ffffff', iconUrl: 'https://cdn.simpleicons.org/vercel/ffffff' },
    { name: 'Snowflake', color: '#29b5e8', iconUrl: 'https://cdn.simpleicons.org/snowflake/29b5e8' },
    { name: 'Supabase', color: '#3ecf8e', iconUrl: 'https://cdn.simpleicons.org/supabase/3ecf8e' },
    { name: 'Zendesk', color: '#17494d', iconUrl: 'https://cdn.simpleicons.org/zendesk/17494d' },
    { name: 'Stripe', color: '#635bff', iconUrl: 'https://cdn.simpleicons.org/stripe/635bff' },
    { name: 'Docker', color: '#2496ed', iconUrl: 'https://cdn.simpleicons.org/docker/2496ed' }
];

// Split into two balanced rows
const half = Math.ceil(TECH_STACK.length / 2);
const ROW_1 = TECH_STACK.slice(0, half);
const ROW_2 = TECH_STACK.slice(half);

export default function TechStackGrid() {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const trackWrapperRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                headerRef.current,
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 80%',
                    }
                }
            );

            gsap.fromTo(
                trackWrapperRef.current,
                { opacity: 0, scale: 0.98 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 75%',
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="tech-marquee-section">
            <div className="tech-marquee-container">
                <div ref={headerRef} className="tech-marquee-header">
                    <h2 className="tech-marquee-title">Enterprise Tech & AI Ecosystem</h2>
                    <p className="tech-marquee-subtitle">
                        Seamlessly connecting autonomous AI systems with your existing core operational tools and modern infrastructure.
                    </p>
                </div>

                <div ref={trackWrapperRef} className="marquee-wrapper">
                    <div className="marquee-mask" />
                    
                    {/* Track 1 (Forward) */}
                    <div className="marquee-track">
                        <div className="marquee-content">
                            {[...ROW_1, ...ROW_1, ...ROW_1, ...ROW_1].map((tech, i) => (
                                <div key={i} className="tech-pill">
                                    <img 
                                        src={tech.iconUrl} 
                                        alt={tech.name} 
                                        className="tech-logo"
                                        loading="lazy"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.nextSibling.style.display = 'inline-block';
                                        }}
                                    />
                                    <span 
                                        className="tech-dot" 
                                        style={{ backgroundColor: tech.color, boxShadow: `0 0 10px ${tech.color}80`, display: 'none' }}
                                    />
                                    <span className="tech-name">{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Track 2 (Reverse) */}
                    <div className="marquee-track reverse">
                        <div className="marquee-content">
                            {[...ROW_2, ...ROW_2, ...ROW_2, ...ROW_2].map((tech, i) => (
                                <div key={i} className="tech-pill">
                                    <img 
                                        src={tech.iconUrl} 
                                        alt={tech.name} 
                                        className="tech-logo"
                                        loading="lazy"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.nextSibling.style.display = 'inline-block';
                                        }}
                                    />
                                    <span 
                                        className="tech-dot" 
                                        style={{ backgroundColor: tech.color, boxShadow: `0 0 10px ${tech.color}80`, display: 'none' }}
                                    />
                                    <span className="tech-name">{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
