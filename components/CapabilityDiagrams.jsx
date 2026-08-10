import React from 'react';

const GlowFilter = ({ id = "glow" }) => (
    <defs>
        <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
            </feMerge>
        </filter>
        <linearGradient id="signalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color--signal)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--color--signal)" stopOpacity="0.1" />
        </linearGradient>
    </defs>
);

export default function CapabilityDiagram({ type }) {
    // 0 = strategy, 1 = automation, 2 = agents, 3 = knowledge, 4 = training/enablement, 5 = governance
    
    // Map string types to indices if needed
    const typeMap = {
        strategy: 0,
        automation: 1,
        agents: 2,
        knowledge: 3,
        enablement: 4,
        governance: 5
    };
    
    const index = typeof type === 'string' ? typeMap[type] : type;

    const svgProps = {
        className: "diagram_svg w-full h-full",
        viewBox: "0 0 500 400",
        preserveAspectRatio: "xMidYMid meet",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        style: { width: '100%', height: '100%', display: 'block', margin: 'auto', maxWidth: '480px', maxHeight: '340px' }
    };

    switch (index) {
        case 0: // Strategy
            return (
                <svg {...svgProps}>
                    <GlowFilter id="glow-0" />
                    {/* Abstract rotating constellation */}
                    <g transform="translate(250,200)">
                        <g>
                            <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="40s" repeatCount="indefinite" />
                            <circle cx="0" cy="0" r="120" stroke="var(--color--ash)" strokeWidth="1" strokeDasharray="2 6" opacity="0.4" />
                            <circle cx="0" cy="0" r="180" stroke="var(--color--ash)" strokeWidth="1" strokeDasharray="1 8" opacity="0.2" />
                            
                            {/* Nodes */}
                            <g>
                                <line x1="0" y1="0" x2="80" y2="-80" stroke="var(--color--signal)" strokeWidth="1.5" opacity="0.6" />
                                <circle cx="80" cy="-80" r="6" fill="var(--color--signal)" filter="url(#glow-0)">
                                    <animate attributeName="opacity" values="0.4;1;0.4" dur="4s" repeatCount="indefinite" />
                                </circle>
                                <circle cx="80" cy="-80" r="16" stroke="var(--color--signal)" strokeWidth="1" opacity="0.3">
                                    <animate attributeName="r" values="16;30;16" dur="4s" repeatCount="indefinite" />
                                    <animate attributeName="opacity" values="0.3;0;0.3" dur="4s" repeatCount="indefinite" />
                                </circle>
                            </g>

                            <g>
                                <line x1="0" y1="0" x2="-100" y2="-40" stroke="var(--color--bone)" strokeWidth="1" opacity="0.3" />
                                <circle cx="-100" cy="-40" r="4" fill="var(--color--bone)" opacity="0.5" />
                            </g>

                            <g>
                                <line x1="0" y1="0" x2="60" y2="100" stroke="var(--color--signal)" strokeWidth="1.5" opacity="0.5" />
                                <circle cx="60" cy="100" r="5" fill="var(--color--signal)" filter="url(#glow-0)">
                                    <animate attributeName="opacity" values="0.3;0.8;0.3" dur="5s" repeatCount="indefinite" />
                                </circle>
                            </g>

                            <g>
                                <line x1="0" y1="0" x2="-60" y2="120" stroke="var(--color--bone)" strokeWidth="1" opacity="0.2" />
                                <circle cx="-60" cy="120" r="3" fill="var(--color--bone)" opacity="0.4" />
                            </g>
                        </g>
                    </g>
                    
                    {/* Central Core */}
                    <circle cx="250" cy="200" r="12" fill="var(--color--surface)" stroke="var(--color--signal)" strokeWidth="2" filter="url(#glow-0)" />
                    <circle cx="250" cy="200" r="4" fill="var(--color--signal)" />
                </svg>
            );
        case 1: // Automation
            return (
                <svg {...svgProps}>
                    <GlowFilter id="glow-1" />
                    {/* Abstract flowing pipelines */}
                    <path d="M 50 150 C 150 150, 200 250, 300 250 C 400 250, 450 150, 450 150" stroke="var(--color--ash)" strokeWidth="2" opacity="0.2" fill="none" />
                    <path d="M 50 250 C 150 250, 200 150, 300 150 C 400 150, 450 250, 450 250" stroke="var(--color--ash)" strokeWidth="2" opacity="0.2" fill="none" />
                    
                    {/* Active Flow 1 */}
                    <path d="M 50 150 C 150 150, 200 250, 300 250 C 400 250, 450 150, 450 150" stroke="var(--color--signal)" strokeWidth="3" fill="none" filter="url(#glow-1)" strokeDasharray="20 40">
                        <animate attributeName="stroke-dashoffset" values="60;0" dur="2s" repeatCount="indefinite" />
                    </path>

                    {/* Active Flow 2 */}
                    <path d="M 50 250 C 150 250, 200 150, 300 150 C 400 150, 450 250, 450 250" stroke="var(--color--bone)" strokeWidth="2" fill="none" strokeDasharray="10 30" opacity="0.6">
                        <animate attributeName="stroke-dashoffset" values="40;0" dur="2.5s" repeatCount="indefinite" />
                    </path>

                    {/* Intersection Nodes */}
                    <circle cx="250" cy="200" r="30" fill="var(--color--surface)" stroke="var(--color--ash)" strokeWidth="1" opacity="0.5" />
                    <circle cx="250" cy="200" r="15" fill="var(--color--signal)" fillOpacity="0.1" stroke="var(--color--signal)" strokeWidth="2" filter="url(#glow-1)">
                        <animate attributeName="r" values="15;20;15" dur="3s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="250" cy="200" r="5" fill="var(--color--bone)" />

                    <circle cx="125" cy="150" r="8" fill="var(--color--surface)" stroke="var(--color--signal)" strokeWidth="1.5" />
                    <circle cx="375" cy="250" r="8" fill="var(--color--surface)" stroke="var(--color--signal)" strokeWidth="1.5" />
                </svg>
            );
        case 2: // Agents
            return (
                <svg {...svgProps}>
                    <GlowFilter id="glow-2" />
                    <g transform="translate(250,200)">
                        <circle cx="0" cy="0" r="80" stroke="url(#signalGrad)" strokeWidth="2" fill="none" opacity="0.5">
                            <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="20s" repeatCount="indefinite" />
                        </circle>
                        <circle cx="0" cy="0" r="140" stroke="var(--color--ash)" strokeWidth="1" strokeDasharray="4 12" fill="none" opacity="0.3">
                            <animateTransform attributeName="transform" type="rotate" from="360 0 0" to="0 0 0" dur="30s" repeatCount="indefinite" />
                        </circle>
                        
                        {/* Core */}
                        <circle cx="0" cy="0" r="24" fill="var(--color--surface)" stroke="var(--color--signal)" strokeWidth="2" filter="url(#glow-2)" />
                        <circle cx="0" cy="0" r="8" fill="var(--color--bone)" />
                        
                        {/* Orbiting Agent 1 */}
                        <g>
                            <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="12s" repeatCount="indefinite" />
                            <line x1="0" y1="0" x2="80" y2="0" stroke="var(--color--signal)" strokeWidth="1" opacity="0.4" />
                            <circle cx="80" cy="0" r="12" fill="var(--color--surface)" stroke="var(--color--signal)" strokeWidth="1.5" />
                            <circle cx="80" cy="0" r="4" fill="var(--color--signal)" filter="url(#glow-2)">
                                <animate attributeName="opacity" values="0.2;1;0.2" dur="2s" repeatCount="indefinite" />
                            </circle>
                        </g>

                        {/* Orbiting Agent 2 */}
                        <g>
                            <animateTransform attributeName="transform" type="rotate" from="120 0 0" to="480 0 0" dur="15s" repeatCount="indefinite" />
                            <line x1="0" y1="0" x2="140" y2="0" stroke="var(--color--bone)" strokeWidth="1" opacity="0.2" />
                            <circle cx="140" cy="0" r="10" fill="var(--color--surface)" stroke="var(--color--bone)" strokeWidth="1.5" />
                            <circle cx="140" cy="0" r="3" fill="var(--color--bone)" />
                        </g>

                        {/* Orbiting Agent 3 */}
                        <g>
                            <animateTransform attributeName="transform" type="rotate" from="240 0 0" to="600 0 0" dur="18s" repeatCount="indefinite" />
                            <line x1="0" y1="0" x2="110" y2="0" stroke="var(--color--signal)" strokeWidth="1" opacity="0.3" />
                            <circle cx="110" cy="0" r="14" fill="var(--color--surface)" stroke="var(--color--signal)" strokeWidth="1.5" />
                            <circle cx="110" cy="0" r="5" fill="var(--color--signal)" filter="url(#glow-2)">
                                <animate attributeName="opacity" values="1;0.2;1" dur="3s" repeatCount="indefinite" />
                            </circle>
                        </g>
                    </g>
                </svg>
            );
        case 3: // Knowledge
            return (
                <svg {...svgProps}>
                    <GlowFilter id="glow-3" />
                    {/* Neural mesh */}
                    <path d="M 100 100 L 250 150 L 400 100 L 350 250 L 250 350 L 150 250 Z" stroke="var(--color--ash)" strokeWidth="1" fill="none" opacity="0.2" />
                    <path d="M 250 150 L 250 350 M 100 100 L 150 250 M 400 100 L 350 250" stroke="var(--color--ash)" strokeWidth="1" fill="none" opacity="0.2" />
                    
                    {/* Glowing active vectors */}
                    <path d="M 100 100 L 250 150 L 350 250" stroke="var(--color--signal)" strokeWidth="2" fill="none" strokeDasharray="10 30" filter="url(#glow-3)">
                        <animate attributeName="stroke-dashoffset" values="40;0" dur="2s" repeatCount="indefinite" />
                    </path>
                    <path d="M 400 100 L 250 150 L 150 250" stroke="var(--color--signal)" strokeWidth="2" fill="none" strokeDasharray="15 45" opacity="0.7">
                        <animate attributeName="stroke-dashoffset" values="60;0" dur="2.5s" repeatCount="indefinite" />
                    </path>

                    {/* Data Points */}
                    {[
                        [100, 100, 4], [250, 150, 8], [400, 100, 5],
                        [350, 250, 6], [250, 350, 10], [150, 250, 5]
                    ].map(([cx, cy, r], i) => (
                        <g key={i}>
                            <circle cx={cx} cy={cy} r={r} fill="var(--color--surface)" stroke={i % 2 === 0 ? "var(--color--signal)" : "var(--color--bone)"} strokeWidth="2" />
                            <circle cx={cx} cy={cy} r={r/2} fill={i % 2 === 0 ? "var(--color--signal)" : "var(--color--bone)"} filter={i % 2 === 0 ? "url(#glow-3)" : ""} >
                                <animate attributeName="opacity" values="0.3;1;0.3" dur={`${2 + i*0.5}s`} repeatCount="indefinite" />
                            </circle>
                        </g>
                    ))}
                    
                    {/* Central processing wave */}
                    <circle cx="250" cy="150" r="30" stroke="var(--color--signal)" strokeWidth="1" fill="none" opacity="0">
                        <animate attributeName="r" values="8;60" dur="2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.8;0" dur="2s" repeatCount="indefinite" />
                    </circle>
                </svg>
            );
        case 4: // Training/Enablement
            return (
                <svg {...svgProps}>
                    <GlowFilter id="glow-4" />
                    {/* Abstract growth graph */}
                    {/* Grid */}
                    <path d="M 50 350 L 450 350 M 50 350 L 50 50" stroke="var(--color--ash)" strokeWidth="1" opacity="0.2" fill="none" />
                    <path d="M 50 250 L 450 250 M 50 150 L 450 150" stroke="var(--color--ash)" strokeWidth="1" opacity="0.1" strokeDasharray="4 4" fill="none" />
                    
                    {/* Baseline */}
                    <path d="M 50 300 Q 250 280 450 260" stroke="var(--color--bone)" strokeWidth="2" strokeDasharray="4 6" opacity="0.4" fill="none" />
                    
                    {/* Exponential Growth */}
                    <path d="M 50 300 Q 300 280 450 80" stroke="var(--color--signal)" strokeWidth="3" fill="none" filter="url(#glow-4)" strokeDasharray="500" strokeDashoffset="500">
                        <animate attributeName="stroke-dashoffset" values="500;0" dur="3s" fill="freeze" calcMode="spline" keySplines="0.4 0 0.2 1" keyTimes="0; 1" />
                    </path>

                    {/* Trailing particles */}
                    <circle cx="0" cy="0" r="4" fill="var(--color--signal)" filter="url(#glow-4)">
                        <animateMotion path="M 50 300 Q 300 280 450 80" dur="3s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="0" cy="0" r="3" fill="var(--color--bone)" opacity="0.8">
                        <animateMotion path="M 50 300 Q 300 280 450 80" dur="3s" begin="1s" repeatCount="indefinite" />
                    </circle>

                    {/* Final Node */}
                    <circle cx="450" cy="80" r="8" fill="var(--color--surface)" stroke="var(--color--signal)" strokeWidth="2" />
                    <circle cx="450" cy="80" r="24" stroke="var(--color--signal)" strokeWidth="1" fill="none" opacity="0.5">
                        <animate attributeName="r" values="8;30" dur="2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.8;0" dur="2s" repeatCount="indefinite" />
                    </circle>
                </svg>
            );
        case 5: // Governance
            return (
                <svg {...svgProps}>
                    <GlowFilter id="glow-5" />
                    {/* Concentric Guardrails */}
                    <g transform="translate(250,200)">
                        {/* Outer Guardrail */}
                        <g>
                            <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="30s" repeatCount="indefinite" />
                            <circle cx="0" cy="0" r="130" stroke="var(--color--ash)" strokeWidth="1" strokeDasharray="10 20" fill="none" opacity="0.3" />
                            <circle cx="130" cy="0" r="4" fill="var(--color--signal)" opacity="0.6" filter="url(#glow-5)" />
                            <circle cx="-130" cy="0" r="4" fill="var(--color--signal)" opacity="0.6" filter="url(#glow-5)" />
                            <circle cx="0" cy="130" r="4" fill="var(--color--bone)" opacity="0.4" />
                            <circle cx="0" cy="-130" r="4" fill="var(--color--bone)" opacity="0.4" />
                        </g>

                        {/* Middle Firewall Layer */}
                        <g>
                            <animateTransform attributeName="transform" type="rotate" from="360 0 0" to="0 0 0" dur="20s" repeatCount="indefinite" />
                            {/* Hexagon Path */}
                            <polygon points="0,-90 78,-45 78,45 0,90 -78,45 -78,-45" stroke="var(--color--signal)" strokeWidth="2" fill="none" opacity="0.6" strokeDasharray="40 10" filter="url(#glow-5)">
                                <animate attributeName="stroke-dashoffset" values="50;0" dur="4s" repeatCount="indefinite" linear="true" />
                            </polygon>
                        </g>
                        
                        {/* Inner Vault Core */}
                        <g>
                            <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="15s" repeatCount="indefinite" />
                            <polygon points="0,-50 43,-25 43,25 0,50 -43,25 -43,-25" stroke="var(--color--bone)" strokeWidth="1" fill="none" opacity="0.4" />
                            <line x1="0" y1="-50" x2="0" y2="50" stroke="var(--color--ash)" strokeWidth="1" opacity="0.2" />
                            <line x1="-43" y1="-25" x2="43" y2="25" stroke="var(--color--ash)" strokeWidth="1" opacity="0.2" />
                            <line x1="-43" y1="25" x2="43" y2="-25" stroke="var(--color--ash)" strokeWidth="1" opacity="0.2" />
                        </g>

                        {/* Immutable Central Data */}
                        <circle cx="0" cy="0" r="18" fill="var(--color--surface)" stroke="var(--color--signal)" strokeWidth="2" filter="url(#glow-5)" />
                        <circle cx="0" cy="0" r="6" fill="var(--color--bone)">
                            <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite" />
                        </circle>
                        
                        {/* Lockdown Connectors */}
                        <path d="M 0 -18 L 0 -50 M 0 18 L 0 50" stroke="var(--color--signal)" strokeWidth="1.5" opacity="0.5" strokeDasharray="4 2">
                            <animate attributeName="opacity" values="0.2;0.8;0.2" dur="2s" repeatCount="indefinite" />
                        </path>
                    </g>
                </svg>
            );
        default:
            return null;
    }
}
