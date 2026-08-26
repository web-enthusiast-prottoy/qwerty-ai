'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
    { href: '/services', label: 'Services' },
    { href: '/who-we-help', label: 'Who We Help' },
    { href: '/services#training', label: 'AI Training' },
    { href: '/our-approach', label: 'Our Approach' },
    { href: '/about', label: 'About' }
];

export default function Navbar() {
    const pathname = usePathname();

    if (pathname === '/_not-found' || pathname === '/404') {
        return null;
    }

    const navRef = useRef(null);
    const overlayRef = useRef(null);
    const burgerRef = useRef(null);
    const menuOpenRef = useRef(false);

    useEffect(() => {
        const nav = navRef.current;
        const overlay = overlayRef.current;
        const burger = burgerRef.current;
        if (!nav || !overlay || !burger) return;

        const ctx = gsap.context(() => {
            const lineTop = burger.querySelector('.is-top');
            const lineBottom = burger.querySelector('.is-bottom');

            /* Intro reveal */
            const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            introTl
                .fromTo(
                    nav,
                    { yPercent: -100, opacity: 0 },
                    { yPercent: 0, opacity: 1, duration: 0.8 }
                )
                .fromTo(
                    nav.querySelectorAll('.nav_brand, .nav_link, .nav_cta-wrapper, .nav_burger'),
                    { y: -16, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6, stagger: 0.06 },
                    '-=0.4'
                );

            /* Scroll: hide on scroll-down, show on scroll-up */
            let showAnim = null;
            introTl.eventCallback('onComplete', () => {
                showAnim = gsap
                    .fromTo(
                        nav,
                        { yPercent: -100 },
                        {
                            yPercent: 0,
                            duration: 0.4,
                            ease: 'power3.out',
                            paused: true,
                            overwrite: 'auto'
                        }
                    )
                    .progress(1);

                ScrollTrigger.create({
                    start: 'top top',
                    end: 'max',
                    onUpdate: (self) => {
                        if (menuOpenRef.current || !showAnim) return;
                        if (self.direction === -1) {
                            showAnim.play();
                        } else if (self.scroll() > 120) {
                            showAnim.reverse();
                        }
                    }
                });
            });

            ScrollTrigger.create({
                start: 80,
                onEnter: () => nav.classList.add('is-scrolled'),
                onLeaveBack: () => nav.classList.remove('is-scrolled')
            });

            /* Mobile menu */
            const menuTl = gsap.timeline({
                paused: true,
                defaults: { ease: 'power4.inOut' },
                onReverseComplete: () => {
                    overlay.setAttribute('aria-hidden', 'true');
                    gsap.set(overlay, { visibility: 'hidden' });
                    gsap.set(document.body, { clearProps: 'overflow' });
                }
            });

            menuTl
                .set(overlay, { visibility: 'visible', opacity: 1 }, 0)
                .set(document.body, { overflow: 'hidden' }, 0)
                .fromTo(
                    overlay,
                    { clipPath: 'inset(0% 0% 100% 0%)' },
                    { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6 },
                    0
                )
                .fromTo(
                    overlay.querySelectorAll('.nav_overlay-link'),
                    { y: 48, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: 'power3.out' },
                    0.25
                )
                .fromTo(
                    overlay.querySelectorAll('.nav_overlay-cta, .nav_overlay-meta'),
                    { y: 24, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: 'power3.out' },
                    0.45
                );

            const burgerTl = gsap.timeline({
                paused: true,
                defaults: { duration: 0.3, ease: 'power3.inOut' }
            });

            burgerTl
                .to(lineTop, { y: 4, rotation: 45 }, 0)
                .to(lineBottom, { y: -4, rotation: -45 }, 0);

            const setMenu = (open) => {
                if (open === menuOpenRef.current) return;
                menuOpenRef.current = open;
                burger.setAttribute('aria-expanded', String(open));
                burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
                overlay.setAttribute('aria-hidden', String(!open));

                if (open) {
                    burgerTl.play();
                    menuTl.timeScale(1).play();
                } else {
                    burgerTl.reverse();
                    menuTl.timeScale(1.4).reverse();
                }
            };

            /* Responsive split — desktop vs. mobile */
            const mm = gsap.matchMedia();

            mm.add('(min-width: 992px)', () => {
                setMenu(false);

                const cleanups = [];
                const links = nav.querySelectorAll('.nav_link');

                links.forEach((link) => {
                    const line = link.querySelector('.nav_link-line');
                    
                    // If it's active, we want to make sure it's visible, but we can rely on CSS for that
                    // However, we prevent hover out from hiding it
                    
                    const onEnter = () => {
                        if (link.classList.contains('is-active')) return;
                        gsap.fromTo(
                            line,
                            { scaleX: 0, transformOrigin: 'left center' },
                            { scaleX: 1, duration: 0.35, ease: 'power3.out' }
                        );
                    };
                    const onLeave = () => {
                        if (link.classList.contains('is-active')) return;
                        gsap.to(line, {
                            scaleX: 0,
                            transformOrigin: 'right center',
                            duration: 0.35,
                            ease: 'power3.in'
                        });
                    };
                    link.addEventListener('mouseenter', onEnter);
                    link.addEventListener('mouseleave', onLeave);
                    cleanups.push(() => {
                        link.removeEventListener('mouseenter', onEnter);
                        link.removeEventListener('mouseleave', onLeave);
                    });
                });

                const cta = nav.querySelector('.nav_cta-wrapper .button');
                if (cta) {
                    const icon = cta.querySelector('.button_icon');
                    const onEnter = () => {
                        gsap.to(icon, { x: 4, duration: 0.3, ease: 'power3.out' });
                    };
                    const onLeave = () => {
                        gsap.to(icon, { x: 0, duration: 0.3, ease: 'power3.out' });
                    };
                    cta.addEventListener('mouseenter', onEnter);
                    cta.addEventListener('mouseleave', onLeave);
                    cleanups.push(() => {
                        cta.removeEventListener('mouseenter', onEnter);
                        cta.removeEventListener('mouseleave', onLeave);
                    });
                }

                return () => cleanups.forEach((fn) => fn());
            });

            mm.add('(max-width: 991px)', () => {
                const onBurgerClick = () => setMenu(!menuOpenRef.current);
                const onBurgerKey = (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setMenu(!menuOpenRef.current);
                    }
                };
                const onEscape = (e) => {
                    if (e.key === 'Escape') setMenu(false);
                };

                burger.addEventListener('click', onBurgerClick);
                burger.addEventListener('keydown', onBurgerKey);
                document.addEventListener('keydown', onEscape);

                const overlayLinks = overlay.querySelectorAll('a');
                const onLinkClick = () => setMenu(false);
                overlayLinks.forEach((a) => a.addEventListener('click', onLinkClick));

                return () => {
                    setMenu(false);
                    burger.removeEventListener('click', onBurgerClick);
                    burger.removeEventListener('keydown', onBurgerKey);
                    document.removeEventListener('keydown', onEscape);
                    overlayLinks.forEach((a) => a.removeEventListener('click', onLinkClick));
                };
            });
        }, navRef);

        return () => ctx.revert();
    }, []);

    return (
        <>
            <header className="nav_component" ref={navRef}>
                <div className="nav_container">
                    <Link href="/" className="nav_brand" aria-label="qwertyAI home">
                        <span className="nav_logo-mark">
                            <span className="nav_logo-q">Q</span>
                            <span className="nav_logo-ai">AI</span>
                        </span>
                        <span className="nav_wordmark">
                            <span className="nav_wordmark-text">qwerty</span>
                            <span className="nav_wordmark-accent">AI</span>
                        </span>
                    </Link>

                    <nav className="nav_menu" aria-label="Primary">
                        {NAV_LINKS.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`nav_link ${isActive ? 'is-active' : ''}`.trim()}
                                >
                                    <span className="nav_link-text">{link.label}</span>
                                    <span className="nav_link-line"></span>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="nav_right">
                        <div className="nav_cta-wrapper">
                            <Link href="/ai-readiness-audit" className="button is-small">
                                <span className="button_text">Get audit</span>
                                <ArrowIcon />
                            </Link>
                        </div>
                        <div
                            className="nav_burger"
                            ref={burgerRef}
                            role="button"
                            tabIndex="0"
                            aria-label="Open menu"
                            aria-expanded="false"
                            aria-controls="nav-overlay"
                        >
                            <span className="nav_burger-line is-top"></span>
                            <span className="nav_burger-line is-bottom"></span>
                        </div>
                    </div>
                </div>
            </header>

            <div className="nav_overlay" id="nav-overlay" ref={overlayRef} aria-hidden="true">
                <nav className="nav_overlay-menu" aria-label="Mobile">
                    {NAV_LINKS.map((link, i) => (
                        <Link key={link.href} href={link.href} className="nav_overlay-link">
                            <span className="nav_overlay-index">{String(i + 1).padStart(2, '0')}</span>
                            <span className="nav_overlay-text">{link.label}</span>
                        </Link>
                    ))}
                </nav>
                <Link href="/ai-readiness-audit" className="button nav_overlay-cta">
                    <span className="button_text">Get audit</span>
                    <ArrowIcon className="is-medium" />
                </Link>
            </div>
        </>
    );
}

function ArrowIcon({ className = '' }) {
    return (
        <svg
            className={`button_icon ${className}`.trim()}
            width="14"
            height="14"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <path d="M2.5 6H9.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6 2.5L9.5 6L6 9.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
