'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

// Target launch date: September 1st, 2026 00:00:00 UTC
const TARGET_DATE = new Date('2026-09-01T00:00:00Z').getTime();

// Google Sheets Webhook URL (SheetMonkey endpoint)
const GOOGLE_SHEET_WEBHOOK_URL =
    process.env.NEXT_PUBLIC_GOOGLE_SHEET_WEBHOOK_URL ||
    'https://api.sheetmonkey.io/form/bCF9weQkeYRTLDfkDETU9V';


export default function ComingSoon() {

    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [email, setEmail] = useState('');
    const [subStatus, setSubStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
    const [subMessage, setSubMessage] = useState('');
    const [vipNumber, setVipNumber] = useState(null);

    const canvasRef = useRef(null);
    const confettiCanvasRef = useRef(null);
    const capabilitiesRef = useRef(null);

    const scrollToCapabilities = () => {
        capabilitiesRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    // Hide main navbar on body when Coming Soon is mounted
    useEffect(() => {
        document.body.classList.add('has-coming-soon');
        return () => {
            document.body.classList.remove('has-coming-soon');
        };
    }, []);

    // Load saved waitlist status
    useEffect(() => {
        const savedWaitlist = localStorage.getItem('qwerty_waitlist_email');
        if (savedWaitlist) {
            setSubStatus('success');
            setVipNumber(localStorage.getItem('qwerty_vip_number') || '#1,482');
        }
    }, []);

    // Countdown Timer logic for September 1, 2026
    useEffect(() => {
        const calculateTime = () => {
            const now = new Date().getTime();
            const difference = TARGET_DATE - now;

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((difference % (1000 * 60)) / 1000)
                });
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            }
        };

        calculateTime();
        const timer = setInterval(calculateTime, 1000);
        return () => clearInterval(timer);
    }, []);

    // Subtle & Minimal 60FPS Cybernetic Particle Canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const handleResize = () => {
            if (!canvas) return;
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', handleResize);

        // Subtle particle configuration
        const numParticles = Math.min(Math.floor(window.innerWidth / 28), 45);
        const particles = [];
        const mouse = { x: null, y: null, radius: 140 };

        const handleMouseMove = (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        const handleMouseLeave = () => {
            mouse.x = null;
            mouse.y = null;
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.35;
                this.vy = (Math.random() - 0.5) * 0.35;
                this.radius = Math.random() * 1.5 + 0.8;
                this.baseColor = Math.random() > 0.3 ? '200, 255, 0' : '240, 237, 232';
                this.alpha = Math.random() * 0.25 + 0.05; // Ultra subtle alpha
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;

                if (mouse.x !== null && mouse.y !== null) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < mouse.radius) {
                        const force = (mouse.radius - dist) / mouse.radius;
                        this.x -= (dx / dist) * force * 1.0;
                        this.y -= (dy / dist) * force * 1.0;
                    }
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${this.baseColor}, ${this.alpha})`;
                ctx.shadowBlur = 4;
                ctx.shadowColor = `rgba(${this.baseColor}, 0.3)`;
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        for (let i = 0; i < numParticles; i++) {
            particles.push(new Particle());
        }

        const render = () => {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();

                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 110) {
                        const alpha = (1 - dist / 110) * 0.08; // Very subtle line opacity
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(200, 255, 0, ${alpha})`;
                        ctx.lineWidth = 0.6;
                        ctx.stroke();
                    }
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    // Confetti Burst on Submission
    const triggerConfetti = useCallback(() => {
        const canvas = confettiCanvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const confetti = [];
        const colors = ['#c8ff00', '#ffffff', '#7a7a8a'];

        for (let i = 0; i < 70; i++) {
            confetti.push({
                x: window.innerWidth / 2,
                y: window.innerHeight / 2 + 20,
                vx: (Math.random() - 0.5) * 14,
                vy: (Math.random() - 0.7) * 14,
                size: Math.random() * 6 + 3,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * Math.PI * 2,
                vRot: (Math.random() - 0.5) * 0.2,
                opacity: 1
            });
        }

        let frame = 0;
        const animateConfetti = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let active = false;

            confetti.forEach((p) => {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.3;
                p.opacity -= 0.014;
                p.rotation += p.vRot;

                if (p.opacity > 0) {
                    active = true;
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rotation);
                    ctx.fillStyle = p.color;
                    ctx.globalAlpha = Math.max(0, p.opacity);
                    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                    ctx.restore();
                }
            });

            frame++;
            if (active && frame < 130) {
                requestAnimationFrame(animateConfetti);
            } else {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        };

        animateConfetti();
    }, []);

    // Form Submission Handler
    const handleSubscribe = async (e) => {
        e.preventDefault();
        const trimmedEmail = email.trim().toLowerCase();
        if (!trimmedEmail || !trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
            setSubStatus('error');
            setSubMessage('Please enter a valid business email address.');
            return;
        }

        setSubStatus('submitting');
        const randomVip = '#' + Math.floor(1000 + Math.random() * 8999);

        try {
            const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
            const formattedDate = new Intl.DateTimeFormat('en-GB', {
                dateStyle: 'medium',
                timeStyle: 'medium',
                timeZone: userTimeZone,
                timeZoneName: 'short'
            }).format(new Date());

            if (GOOGLE_SHEET_WEBHOOK_URL) {
                await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        'Email': trimmedEmail,
                        'VIP Number': randomVip,
                        'Date': `${formattedDate} (${userTimeZone})`,
                        'Timezone': userTimeZone,
                        'Source': 'Coming Soon Launch List'
                    })
                });
            }
        } catch (err) {
            console.error('Waitlist submission error:', err);
        }



        // Save locally and show confirmation
        localStorage.setItem('qwerty_waitlist_email', trimmedEmail);
        localStorage.setItem('qwerty_vip_number', randomVip);

        setVipNumber(randomVip);
        setSubStatus('success');
        setSubMessage(`Access granted! You are VIP Access ${randomVip}.`);
        triggerConfetti();
    };


    return (
        <div className="coming-soon_wrapper coming-soon_wrapper--minimal">
            {/* Background Canvas Layer */}
            <canvas ref={canvasRef} className="coming-soon_canvas" />
            <canvas ref={confettiCanvasRef} className="coming-soon_confetti-canvas" />

            {/* Subtle Glowing Backdrop Orbs */}
            <div className="coming-soon_orb coming-soon_orb--primary-subtle" />
            <div className="coming-soon_orb coming-soon_orb--secondary-subtle" />
            <div className="coming-soon_scanline" />

            {/* Main Centered Minimal Container */}
            <div className="coming-soon_minimal-container">
                {/* Top Navigation Bar with Logo & Right-Aligned Scroll Button */}
                <div className="coming-soon_top-bar">
                    <div className="coming-soon_minimal-brand" style={{ marginBottom: 0 }}>
                        <span className="coming-soon_brand-mark">Q</span>
                        <span className="coming-soon_brand-name">
                            qwerty<span className="text-signal">AI</span>
                        </span>
                    </div>

                    <button 
                        onClick={scrollToCapabilities}
                        className="coming-soon_scroll-btn"
                        aria-label="Scroll to services"
                    >
                        <span>Our concept</span>
                        <span className="coming-soon_scroll-icon">
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 2V8M5 8L2 5M5 8L8 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                    </button>
                </div>

                {/* Hero Headline */}
                <h1 className="coming-soon_minimal-heading">
                    AI SHOULD MAKE YOUR <br />
                    BUSINESS <span className="text-signal">MORE MONEY.</span>
                </h1>

                <p className="coming-soon_minimal-subtext">
                    qwertyAI helps businesses use AI to save time, reduce costs, increase capacity and make more money.<br />
                    We find the opportunity, build the system and keep improving it.<br />
                    Launching 1 September 2026
                </p>

                {/* September 1, 2026 Live Countdown */}
                <div className="coming-soon_countdown">
                    <div className="coming-soon_countdown-card">
                        <span className="coming-soon_countdown-num">{String(timeLeft.days).padStart(2, '0')}</span>
                        <span className="coming-soon_countdown-label">DAYS</span>
                    </div>
                    <div className="coming-soon_countdown-colon">:</div>
                    <div className="coming-soon_countdown-card">
                        <span className="coming-soon_countdown-num">{String(timeLeft.hours).padStart(2, '0')}</span>
                        <span className="coming-soon_countdown-label">HOURS</span>
                    </div>
                    <div className="coming-soon_countdown-colon">:</div>
                    <div className="coming-soon_countdown-card">
                        <span className="coming-soon_countdown-num">{String(timeLeft.minutes).padStart(2, '0')}</span>
                        <span className="coming-soon_countdown-label">MINUTES</span>
                    </div>
                    <div className="coming-soon_countdown-colon">:</div>
                    <div className="coming-soon_countdown-card">
                        <span className="coming-soon_countdown-num">{String(timeLeft.seconds).padStart(2, '0')}</span>
                        <span className="coming-soon_countdown-label">SECONDS</span>
                    </div>
                </div>

                {/* Priority Waitlist Form */}
                <div className="coming-soon_waitlist-card coming-soon_waitlist-card--minimal">
                    <h2 className="coming-soon_waitlist-title">
                        Be first to put AI to work.
                    </h2>
                    <p className="coming-soon_waitlist-sub">
                        Join the launch list for <strong className="text-signal">practical AI ideas</strong>, qwertyAI updates and priority access to our first consultation slots.
                    </p>

                    {subStatus === 'success' ? (
                        <div className="coming-soon_success-box">
                            <div className="coming-soon_success-icon">✓</div>
                            <div>
                                <div className="coming-soon_success-title">VIP ACCESS CONFIRMED</div>
                                <div className="coming-soon_success-desc">
                                    Your position is <span className="text-signal font-mono font-bold">{vipNumber}</span>. We will invite you on launch day.
                                </div>
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleSubscribe} className="coming-soon_form">
                            <div className="coming-soon_input-wrapper">
                                <input
                                    type="email"
                                    placeholder="work email address"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (subStatus === 'error') setSubStatus('idle');
                                    }}
                                    className={`coming-soon_input ${subStatus === 'error' ? 'has-error' : ''}`}
                                    required
                                />
                                <button
                                    type="submit"
                                    disabled={subStatus === 'submitting'}
                                    className="coming-soon_submit-btn"
                                >
                                    {subStatus === 'submitting' ? (
                                        <span className="coming-soon_spinner" />
                                    ) : (
                                        <>
                                            <span>Join The Launch List</span>
                                            <svg width="14" height="14" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M2.5 6H9.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M6 2.5L9.5 6L6 9.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </>
                                    )}
                                </button>
                            </div>
                            {subStatus === 'error' && (
                                <div className="coming-soon_error-text">{subMessage}</div>
                            )}
                        </form>
                    )}
                </div>
            </div>

            {/* Capabilities Section */}
            <div ref={capabilitiesRef} className="coming-soon_capabilities-section">
                
                {/* Section Top Gradient Border */}
                <div className="coming-soon_capabilities-divider" />

                {/* Section Header */}
                <div className="coming-soon_capabilities-header">
                    <h2 style={{ fontSize: 'var(--heading--h2-size)', fontWeight: 300, color: 'var(--color--bone)', letterSpacing: 'var(--tracking--tight)', marginBottom: '0.75rem' }}>
                        How We Deliver AI That Works.
                    </h2>
                    <p style={{ color: 'var(--color--ash)', fontSize: 'var(--text-size--regular)', lineHeight: 1.6 }}>
                        From initial feasibility audits to custom system engineering and continuous optimization.
                    </p>
                </div>

                {/* 3-Stage Cards Grid */}
                <div className="coming-soon_capabilities-grid">
                    
                    {/* Stage 01: FIND IT */}
                    <div className="coming-soon_capability-card">
                        <div className="coming-soon_capability-glow" />
                        
                        <div>
                            {/* Professional Animated SVG: AI Audit Radar & Opportunity Scanner */}
                            <div className="coming-soon_capability-icon-box">
                                <svg width="200" height="70" viewBox="0 0 200 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <line x1="20" y1="35" x2="180" y2="35" stroke="rgba(240, 237, 232, 0.08)" strokeWidth="1" strokeDasharray="3 3" />
                                    <line x1="100" y1="10" x2="100" y2="60" stroke="rgba(240, 237, 232, 0.08)" strokeWidth="1" strokeDasharray="3 3" />
                                    <circle cx="100" cy="35" r="22" stroke="rgba(240, 237, 232, 0.1)" strokeWidth="1" />
                                    <circle cx="100" cy="35" r="10" stroke="rgba(200, 255, 0, 0.2)" strokeWidth="1" />
                                    <circle cx="55" cy="25" r="3.5" fill="#7a7a8a" />
                                    <circle cx="145" cy="45" r="3.5" fill="#7a7a8a" />
                                    <circle cx="100" cy="35" r="4" fill="#c8ff00" />
                                    <circle cx="100" cy="35" r="12" stroke="#c8ff00" strokeWidth="1" opacity="0.6">
                                        <animate attributeName="r" values="4;24;4" dur="3s" repeatCount="indefinite" />
                                        <animate attributeName="opacity" values="0.8;0;0.8" dur="3s" repeatCount="indefinite" />
                                    </circle>
                                    <line x1="20" y1="10" x2="20" y2="60" stroke="#c8ff00" strokeWidth="1.5" opacity="0.7">
                                        <animate attributeName="x1" values="20;180;20" dur="4s" repeatCount="indefinite" />
                                        <animate attributeName="x2" values="20;180;20" dur="4s" repeatCount="indefinite" />
                                    </line>
                                </svg>
                            </div>

                            <h3 className="coming-soon_capability-title">
                                FIND IT
                            </h3>
                            <p className="coming-soon_capability-desc">
                                AI audits, strategy and opportunity identification.
                            </p>
                        </div>
                    </div>

                    {/* Stage 02: BUILD IT */}
                    <div className="coming-soon_capability-card">
                        <div className="coming-soon_capability-glow" />
                        
                        <div>
                            {/* Professional Animated SVG: AI Orchestration Node & System Pipeline */}
                            <div className="coming-soon_capability-icon-box">
                                <svg width="200" height="70" viewBox="0 0 200 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M30 35H80M120 35H170" stroke="rgba(240, 237, 232, 0.15)" strokeWidth="1.5" />
                                    <path d="M30 35Q55 15 80 35T130 35" stroke="rgba(200, 255, 0, 0.25)" strokeWidth="1" strokeDasharray="3 3" fill="none" />
                                    <rect x="15" y="23" width="24" height="24" rx="4" fill="#111116" stroke="rgba(240, 237, 232, 0.2)" strokeWidth="1.5" />
                                    <circle cx="27" cy="35" r="3" fill="#7a7a8a" />
                                    <rect x="80" y="19" width="40" height="32" rx="6" fill="#08080a" stroke="#c8ff00" strokeWidth="1.5" />
                                    <circle cx="100" cy="35" r="5" fill="#c8ff00" opacity="0.8">
                                        <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
                                    </circle>
                                    <rect x="161" y="23" width="24" height="24" rx="4" fill="#111116" stroke="rgba(240, 237, 232, 0.2)" strokeWidth="1.5" />
                                    <path d="M169 31L177 39M177 31L169 39" stroke="#c8ff00" strokeWidth="1.5" strokeLinecap="round" />
                                    <circle cx="0" cy="0" r="3" fill="#c8ff00">
                                        <animateMotion dur="2s" repeatCount="indefinite" path="M30 35H80" keyTimes="0; 1" keySplines="0.25 0.1 0.25 1" calcMode="spline" />
                                        <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.1; 0.9; 1" dur="2s" repeatCount="indefinite" />
                                    </circle>
                                    <circle cx="0" cy="0" r="3" fill="#f0ede8">
                                        <animateMotion dur="2s" begin="0.8s" repeatCount="indefinite" path="M120 35H170" keyTimes="0; 1" keySplines="0.25 0.1 0.25 1" calcMode="spline" />
                                        <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.1; 0.9; 1" dur="2s" begin="0.8s" repeatCount="indefinite" />
                                    </circle>
                                </svg>
                            </div>

                            <h3 className="coming-soon_capability-title">
                                BUILD IT
                            </h3>
                            <p className="coming-soon_capability-desc">
                                Automation, AI assistants, integrations and knowledge systems.
                            </p>
                        </div>
                    </div>

                    {/* Stage 03: IMPROVE IT */}
                    <div className="coming-soon_capability-card">
                        <div className="coming-soon_capability-glow" />
                        
                        <div>
                            {/* Professional Animated SVG: Continuous Optimisation Metric & SLA Monitor */}
                            <div className="coming-soon_capability-icon-box">
                                <svg width="200" height="70" viewBox="0 0 200 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <line x1="20" y1="52" x2="180" y2="52" stroke="rgba(240, 237, 232, 0.1)" strokeWidth="1.5" strokeLinecap="round" />
                                    <rect x="35" y="32" width="6" height="20" rx="1.5" fill="rgba(240, 237, 232, 0.2)">
                                        <animate attributeName="height" values="20;32;20" dur="2.4s" repeatCount="indefinite" />
                                        <animate attributeName="y" values="32;20;32" dur="2.4s" repeatCount="indefinite" />
                                    </rect>
                                    <rect x="50" y="24" width="6" height="28" rx="1.5" fill="rgba(240, 237, 232, 0.3)">
                                        <animate attributeName="height" values="28;16;28" dur="2.8s" repeatCount="indefinite" />
                                        <animate attributeName="y" values="24;36;24" dur="2.8s" repeatCount="indefinite" />
                                    </rect>
                                    <rect x="65" y="18" width="6" height="34" rx="1.5" fill="#c8ff00">
                                        <animate attributeName="height" values="34;40;34" dur="2s" repeatCount="indefinite" />
                                        <animate attributeName="y" values="18;12;18" dur="2s" repeatCount="indefinite" />
                                    </rect>
                                    <path d="M85 45Q115 15 145 35T185 20" stroke="#c8ff00" strokeWidth="2" strokeLinecap="round" fill="none" />
                                    <circle cx="0" cy="0" r="3.5" fill="#c8ff00">
                                        <animateMotion dur="2.6s" repeatCount="indefinite" path="M85 45Q115 15 145 35T185 20" keyTimes="0; 1" keySplines="0.25 0.1 0.25 1" calcMode="spline" />
                                        <animate attributeName="opacity" values="0; 1; 1; 0" keyTimes="0; 0.1; 0.9; 1" dur="2.6s" repeatCount="indefinite" />
                                    </circle>
                                </svg>
                            </div>

                            <h3 className="coming-soon_capability-title">
                                IMPROVE IT
                            </h3>
                            <p className="coming-soon_capability-desc">
                                Training, maintenance, optimisation and ongoing AI support.
                            </p>
                        </div>
                    </div>

                </div>

                {/* Location Telemetry Footer Bar */}
                <div className="coming-soon_location-bar">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color--signal, #c8ff00)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="coming-soon_location-icon">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <span>Based in Maidstone, Kent</span>
                    <span style={{ color: 'rgba(200, 255, 0, 0.4)' }}>•</span>
                    <span style={{ color: 'rgba(240, 237, 232, 0.9)' }}>Working with businesses across the UK</span>
                </div>

            </div>
        </div>
    );
}
