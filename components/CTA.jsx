'use client';

import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
    const sectionRef = useRef(null);

    // Interactive Calculator State
    const [teamSize, setTeamSize] = useState(15);
    const [weeklyHours, setWeeklyHours] = useState(8);
    const [hourlyRate, setHourlyRate] = useState(60);
    const [selectedFocus, setSelectedFocus] = useState('automation');

    const [copied, setCopied] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });

    // Live Calculations
    const efficiencyFactor = selectedFocus === 'automation' ? 0.45 : selectedFocus === 'saas' ? 0.35 : 0.40;
    
    const annualHoursSaved = Math.round(teamSize * weeklyHours * 52 * efficiencyFactor);
    const annualMoneySaved = Math.round(annualHoursSaved * (hourlyRate || 60));
    const capacityFte = (annualHoursSaved / 2080).toFixed(1);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header animation
            gsap.fromTo(
                '.cta_intro > *',
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.cta_intro',
                        start: 'top 85%'
                    }
                }
            );

            // Card container animation
            gsap.fromTo(
                '.cta_card',
                { y: 40, opacity: 0, scale: 0.98 },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.9,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.cta_card',
                        start: 'top 85%'
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleCopyEmail = (e) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText('hello@qwertyai.ai');
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    const handleOpenModal = () => {
        setIsModalOpen(true);
        setFormSubmitted(false);
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        setFormSubmitted(true);
    };

    const formattedMoney = new Intl.NumberFormat('en-GB', {
        style: 'currency',
        currency: 'GBP',
        maximumFractionDigits: 0
    }).format(annualMoneySaved);

    const formattedHours = annualHoursSaved.toLocaleString('en-US');

    return (
        <section className="section_cta" id="contact" ref={sectionRef}>
            <div className="padding-global">
                <div className="container-large">
                    <div className="padding-section-large">
                        
                        {/* Main CTA Card */}
                        <div className="cta_card">
                            
                            {/* Radial Glow */}
                            <div className="cta_card_glow" aria-hidden="true" />

                            {/* Headline & Required Copy */}
                            <div className="cta_intro">
                                <h2 className="cta_heading">Ready to make AI useful?</h2>
                                <p className="cta_description">
                                    Tell us where time, money or momentum is being lost. We will identify the strongest AI opportunity and recommend a practical next step.
                                </p>
                            </div>

                            {/* Guided Interactive Savings Journey with Breathing Room */}
                            <div className="cta_calculator_box">
                                
                                <div className="cta_calc_grid">
                                    
                                    {/* Left Side: Step-by-Step Inputs */}
                                    <div className="cta_calc_controls">
                                        
                                        {/* Step 1: Select Friction Focus */}
                                        <div className="cta_calc_group">
                                            <div className="cta_step_tag">01 / SELECT FRICTION FOCUS</div>
                                            <div className="cta_focus_pills">
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedFocus('automation')}
                                                    className={`cta_focus_pill ${selectedFocus === 'automation' ? 'is-active' : ''}`}
                                                >
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <circle cx="12" cy="12" r="10" />
                                                        <polyline points="12 6 12 12 16 14" />
                                                    </svg>
                                                    <span>Time (Workflows)</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedFocus('saas')}
                                                    className={`cta_focus_pill ${selectedFocus === 'saas' ? 'is-active' : ''}`}
                                                >
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <line x1="12" y1="1" x2="12" y2="23" />
                                                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                                                    </svg>
                                                    <span>Money (Tools/Spend)</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedFocus('knowledge')}
                                                    className={`cta_focus_pill ${selectedFocus === 'knowledge' ? 'is-active' : ''}`}
                                                >
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                                                    </svg>
                                                    <span>Momentum (Knowledge)</span>
                                                </button>
                                            </div>
                                        </div>

                                        {/* Step 2: Estimate Team Scale */}
                                        <div className="cta_calc_group">
                                            <div className="cta_step_tag">02 / ESTIMATE TEAM SCALE</div>
                                            
                                            {/* Team Size */}
                                            <div className="cta_calc_slider_item">
                                                <div className="cta_calc_label_val">
                                                    <label htmlFor="team-size-slider" className="cta_calc_label">Team Size</label>
                                                    <span className="cta_calc_val_display">{teamSize} people</span>
                                                </div>
                                                <input
                                                    id="team-size-slider"
                                                    type="range"
                                                    min="2"
                                                    max="150"
                                                    value={teamSize}
                                                    onChange={(e) => setTeamSize(Number(e.target.value))}
                                                    className="cta_range_input"
                                                />
                                            </div>

                                            {/* Manual Hours */}
                                            <div className="cta_calc_slider_item">
                                                <div className="cta_calc_label_val">
                                                    <label htmlFor="hours-slider" className="cta_calc_label">Manual Hours / Person / Week</label>
                                                    <span className="cta_calc_val_display">{weeklyHours} hrs / week</span>
                                                </div>
                                                <input
                                                    id="hours-slider"
                                                    type="range"
                                                    min="2"
                                                    max="25"
                                                    value={weeklyHours}
                                                    onChange={(e) => setWeeklyHours(Number(e.target.value))}
                                                    className="cta_range_input"
                                                />
                                            </div>
                                        </div>

                                        {/* Step 3: Average Hourly Cost Input */}
                                        <div className="cta_calc_group">
                                            <div className="cta_step_tag">03 / AVERAGE HOURLY RATE (£/HR)</div>
                                            <div className="cta_rate_input_wrapper">
                                                <div className="cta_rate_input_box">
                                                    <span className="cta_currency_symbol">£</span>
                                                    <input
                                                        id="hourly-rate-input"
                                                        type="number"
                                                        min="10"
                                                        max="500"
                                                        value={hourlyRate}
                                                        onChange={(e) => setHourlyRate(e.target.value === '' ? '' : Number(e.target.value))}
                                                        className="cta_rate_number_input"
                                                        placeholder="60"
                                                    />
                                                    <span className="cta_rate_unit">/ hr</span>
                                                </div>

                                                <div className="cta_rate_presets">
                                                    {[40, 60, 80, 100, 120].map((rate) => (
                                                        <button
                                                            key={rate}
                                                            type="button"
                                                            onClick={() => setHourlyRate(rate)}
                                                            className={`cta_rate_preset_pill ${hourlyRate === rate ? 'is-active' : ''}`}
                                                        >
                                                            £{rate}/hr
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                    </div>

                                    {/* Right Side: Unlocked Impact Results */}
                                    <div className="cta_calc_results_card">
                                        <div className="cta_step_tag">04 / UNLOCKED IMPACT</div>

                                        <div className="cta_results_main">
                                            <div className="cta_result_metric">
                                                <span className="cta_metric_label">Est. Annual Value</span>
                                                <span className="cta_metric_number text-signal">{formattedMoney}</span>
                                                <span className="cta_metric_sub">in reclaimed capacity per year</span>
                                            </div>

                                            <div className="cta_result_grid_sub">
                                                <div className="cta_sub_metric">
                                                    <span className="cta_sub_label">Hours Reclaimed</span>
                                                    <span className="cta_sub_val">{formattedHours} hrs / yr</span>
                                                </div>
                                                <div className="cta_sub_metric">
                                                    <span className="cta_sub_label">Capacity Gain</span>
                                                    <span className="cta_sub_val">+{capacityFte} FTE</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="cta_results_footer">
                                            <span className="cta_reco_label">Recommended Next Step</span>
                                            <span className="cta_reco_val">
                                                {selectedFocus === 'automation' && 'Workflow Audit & Automation Architecture Blueprint'}
                                                {selectedFocus === 'saas' && 'SaaS Stack Audit & Custom Agent Consolidation Plan'}
                                                {selectedFocus === 'knowledge' && 'Internal AI Knowledge System & Team Pilot'}
                                            </span>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            {/* Actions: Primary Button & Alternative Contact */}
                            <div className="cta_actions">
                                
                                {/* Primary Button: Start a conversation */}
                                <button
                                    type="button"
                                    onClick={handleOpenModal}
                                    className="button cta_primary_btn"
                                >
                                    <span className="button_text">Start a conversation</span>
                                    <svg className="button_icon" width="14" height="14" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                        <path d="M2.5 6H9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        <path d="M6 2.5L9.5 6L6 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </button>

                                {/* Alternative Contact Pill */}
                                <div className="cta_alt_contact">
                                    <span className="cta_alt_label">Alternative contact:</span>
                                    <a
                                        href="mailto:hello@qwertyai.ai"
                                        className="cta_alt_email_link"
                                    >
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <rect x="2" y="4" width="20" height="16" rx="2" />
                                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                        </svg>
                                        hello@qwertyai.ai
                                    </a>

                                    <button
                                        type="button"
                                        onClick={handleCopyEmail}
                                        className="cta_copy_btn"
                                        title="Copy email to clipboard"
                                    >
                                        {copied ? (
                                            <span className="cta_copy_success">✓ Copied</span>
                                        ) : (
                                            <>
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                                                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                                </svg>
                                                <span>Copy</span>
                                            </>
                                        )}
                                    </button>
                                </div>

                            </div>

                            {/* Trust Footer micro-text with SVG Icons */}
                            <div className="cta_trust_footer">
                                <span className="cta_trust_item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                                    </svg>
                                    100% Confidential
                                </span>
                                <span className="cta_trust_dot">•</span>
                                <span className="cta_trust_item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                                    </svg>
                                    Response within 24 hours
                                </span>
                                <span className="cta_trust_dot">•</span>
                                <span className="cta_trust_item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="10"/>
                                        <circle cx="12" cy="12" r="6"/>
                                        <circle cx="12" cy="12" r="2"/>
                                    </svg>
                                    Practical, hype-free advice
                                </span>
                            </div>

                        </div>

                    </div>
                </div>
            </div>

            {/* Conversation Modal */}
            {isModalOpen && (
                <div className="cta_modal_overlay" onClick={() => setIsModalOpen(false)}>
                    <div
                        className="cta_modal_content"
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="modal-title"
                    >
                        <button
                            type="button"
                            className="cta_modal_close"
                            onClick={() => setIsModalOpen(false)}
                            aria-label="Close modal"
                        >
                            ✕
                        </button>

                        {!formSubmitted ? (
                            <>
                                <div className="cta_modal_header">
                                    <h3 id="modal-title" className="cta_modal_title">
                                        Start a conversation
                                    </h3>
                                    <p className="cta_modal_sub">
                                        Calculated potential: <strong className="text-signal">{formattedMoney} / yr</strong> ({formattedHours} hrs saved/yr for a team of {teamSize} @ £{hourlyRate || 60}/hr).
                                    </p>
                                </div>

                                <form onSubmit={handleFormSubmit} className="cta_modal_form">
                                    <div className="cta_form_group">
                                        <label htmlFor="form-name" className="cta_form_label">Your Name</label>
                                        <input
                                            id="form-name"
                                            type="text"
                                            required
                                            placeholder="Jane Doe"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="cta_form_input"
                                        />
                                    </div>

                                    <div className="cta_form_group">
                                        <label htmlFor="form-email" className="cta_form_label">Work Email</label>
                                        <input
                                            id="form-email"
                                            type="email"
                                            required
                                            placeholder="jane@company.com"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="cta_form_input"
                                        />
                                    </div>

                                    <div className="cta_form_group">
                                        <label htmlFor="form-company" className="cta_form_label">Company / Organisation</label>
                                        <input
                                            id="form-company"
                                            type="text"
                                            placeholder="Acme Corp"
                                            value={formData.company}
                                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                            className="cta_form_input"
                                        />
                                    </div>

                                    <div className="cta_form_group">
                                        <label htmlFor="form-message" className="cta_form_label">Describe where time, money or momentum is being lost</label>
                                        <textarea
                                            id="form-message"
                                            rows={3}
                                            placeholder={`We have ${teamSize} people spending ~${weeklyHours} hrs/week on repetitive work @ £${hourlyRate || 60}/hr...`}
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="cta_form_textarea"
                                        />
                                    </div>

                                    <button type="submit" className="button w-full">
                                        <span className="button_text">Send Message</span>
                                        <svg className="button_icon" width="12" height="12" viewBox="0 0 12 12" fill="none">
                                            <path d="M2.5 6H9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                            <path d="M6 2.5L9.5 6L6 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </button>

                                    <p className="cta_form_direct">
                                        Or email us directly at <a href="mailto:hello@qwertyai.ai" className="text-signal underline">hello@qwertyai.ai</a>
                                    </p>
                                </form>
                            </>
                        ) : (
                            <div className="cta_modal_success">
                                <div className="cta_success_icon">
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color--signal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                                        <polyline points="22 4 12 14.01 9 11.01"/>
                                    </svg>
                                </div>
                                <h3>Conversation Initiated</h3>
                                <p>
                                    Thank you, {formData.name || 'there'}. We have received your calculation details.
                                    Our team will analyze your operational profile and reach out to <strong>{formData.email || 'hello@qwertyai.ai'}</strong> within 24 hours.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="button is-outline mt-6"
                                >
                                    Close Window
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
}
