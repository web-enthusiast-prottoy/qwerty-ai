'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Stats() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.stats_title',
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.stats_header',
                        start: 'top 85%'
                    }
                }
            );

            gsap.fromTo(
                '.stat_item',
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.stats_grid',
                        start: 'top 85%'
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="section_stats" ref={sectionRef}>
            <div className="padding-global">
                <div className="container-large">
                    <div className="padding-section-medium">
                        <div className="stats_header">
                            <h2 className="stats_title">The business case for AI is already here</h2>
                        </div>
                        <div className="stats_grid">
                            <div className="stat_item">
                                <div className="stat_number">44%</div>
                                <div className="stat_label">OF ORGANISATIONS USE AI DAILY</div>
                            </div>
                            <div className="stat_item">
                                <div className="stat_number">70%</div>
                                <div className="stat_label">OF UK WORKERS ARE EXPOSED TO AI-READY TASKS</div>
                            </div>
                            <div className="stat_item">
                                <div className="stat_number">14%</div>
                                <div className="stat_label">AVERAGE PRODUCTIVITY UPLIFT</div>
                            </div>
                            <div className="stat_item">
                                <div className="stat_number">34%</div>
                                <div className="stat_label">UPLIFT FOR LESS EXPERIENCED STAFF</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
