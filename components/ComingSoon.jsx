'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

// Target launch date: September 1st, 2026 00:00:00 UTC
const TARGET_DATE = new Date('2026-09-01T00:00:00Z').getTime();

export default function ComingSoon() {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [email, setEmail] = useState('');
    const [subStatus, setSubStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
    const [subMessage, setSubMessage] = useState('');
    const [vipNumber, setVipNumber] = useState(null);

    const canvasRef = useRef(null);
    const confettiCanvasRef = useRef(null);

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
    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!email || !email.includes('@') || !email.includes('.')) {
            setSubStatus('error');
            setSubMessage('Please enter a valid business email address.');
            return;
        }

        setSubStatus('submitting');

        setTimeout(() => {
            const randomVip = '#' + Math.floor(1000 + Math.random() * 8999);
            localStorage.setItem('qwerty_waitlist_email', email);
            localStorage.setItem('qwerty_vip_number', randomVip);

            setVipNumber(randomVip);
            setSubStatus('success');
            setSubMessage(`Access granted! You are VIP Access ${randomVip}.`);
            triggerConfetti();
        }, 600);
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
                {/* Brand Logo */}
                <div className="coming-soon_minimal-brand">
                    <span className="coming-soon_brand-mark">Q</span>
                    <span className="coming-soon_brand-name">
                        qwerty<span className="text-signal">AI</span>
                    </span>
                </div>

                {/* Hero Headline */}
                <h1 className="coming-soon_minimal-heading">
                    THE FUTURE OF <br />
                    <span className="coming-soon_gradient-text">ENTERPRISE AI</span> <br />
                    IS COMMENCING.
                </h1>

                <p className="coming-soon_minimal-subtext">
                    Launching September 1, 2026. Autonomous agent systems & enterprise automation.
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
                        Request Priority Access & AI Audit
                    </h2>
                    <p className="coming-soon_waitlist-sub">
                        Join over <strong className="text-signal">1,480+ ambitious leaders</strong> receiving early access to our autonomous agent frameworks.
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
                                    placeholder="enter.your@company.com"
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
                                            <span>JOIN VIP QUEUE</span>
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
        </div>
    );
}
