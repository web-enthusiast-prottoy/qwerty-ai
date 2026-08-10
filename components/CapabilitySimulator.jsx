'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';

export default function CapabilitySimulator() {
    const [scenario, setScenario] = useState('sql');
    const [routingBias, setRoutingBias] = useState(2); // 1 = Cost, 2 = Balanced, 3 = Speed
    const [ragEnabled, setRagEnabled] = useState(true);
    const [piiEnabled, setPiiEnabled] = useState(true);
    
    const [logs, setLogs] = useState([
        { text: '> Click "RUN PIPELINE" to trigger a simulated execution trace.', type: 'dim' }
    ]);
    const [isRunning, setIsRunning] = useState(false);
    const terminalEndRef = useRef(null);

    // Auto scroll terminal to bottom
    useEffect(() => {
        if (terminalEndRef.current) {
            terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [logs]);

    // Live Metrics Calculations
    const metrics = useMemo(() => {
        let baseLatency = 120;
        let baseCost = 0.0015;

        // Scenario adjustment
        if (scenario === 'pii') {
            baseLatency = 90;
            baseCost = 0.0008;
        } else if (scenario === 'route') {
            baseLatency = 40;
            baseCost = 0.0004;
        }

        // Routing Bias adjustment
        // 1 (Cost): +150ms latency, -40% cost
        // 2 (Balanced): +40ms latency, +0% cost
        // 3 (Speed): +0ms latency, +120% cost
        if (routingBias === 1) {
            baseLatency += 150;
            baseCost *= 0.6;
        } else if (routingBias === 2) {
            baseLatency += 40;
        } else if (routingBias === 3) {
            baseCost *= 2.2;
        }

        // Feature flags additions
        if (ragEnabled) {
            baseLatency += 90;
            baseCost += 0.0003;
        }
        if (piiEnabled) {
            baseLatency += 35;
            baseCost += 0.0002;
        }

        const securityStatus = piiEnabled ? 'PASS' : 'EXPOSED PII';

        return {
            latency: `${baseLatency}ms`,
            cost: `$${baseCost.toFixed(5)}`,
            security: securityStatus
        };
    }, [scenario, routingBias, ragEnabled, piiEnabled]);

    const runPipeline = () => {
        if (isRunning) return;
        setIsRunning(true);
        setLogs([{ text: '> Initializing simulated pipeline...', type: 'command' }]);

        const steps = [];

        if (scenario === 'sql') {
            steps.push(
                { text: `[Planner] Goal: Extract active subscription metrics & sync to CRM`, type: 'info', delay: 300 },
                { text: `[Routing] Selected model via routing bias: ${routingBias === 1 ? 'Cost-optimized' : routingBias === 3 ? 'Ultra-low latency' : 'Balanced'}`, type: 'info', delay: 700 }
            );

            if (ragEnabled) {
                steps.push(
                    { text: `[RAG] Querying structured Graph DB for subscription mapping schema...`, type: 'info', delay: 1100 },
                    { text: `[RAG] Schema match: Found tables [subscriptions, client_records] with direct relation`, type: 'success', delay: 1500 }
                );
            } else {
                steps.push(
                    { text: `[RAG] Knowledge Graph lookup skipped. Guessing database columns...`, type: 'warn', delay: 1100 }
                );
            }

            steps.push(
                { text: `[Executor] Running SQL query: SELECT client_id, sub_total FROM subscriptions WHERE status = 'active'`, type: 'info', delay: 1900 }
            );

            if (piiEnabled) {
                steps.push(
                    { text: `[PII Auditor] Checking payload... Redacting matching credit cards & client IDs...`, type: 'info', delay: 2300 },
                    { text: `[PII Auditor] Redacted 4 instances of client IDs. Payload safe.`, type: 'success', delay: 2700 }
                );
            } else {
                steps.push(
                    { text: `[PII Auditor] WARNING: PII Audit bypassed. Customer client IDs exposed in trace.`, type: 'warn', delay: 2300 }
                );
            }

            steps.push(
                { text: `[Consensus] Consensus reached on execution output.`, type: 'success', delay: 3100 },
                { text: `> Swarm pipeline complete. Sync successful to HubSpot Webhook.`, type: 'success', delay: 3500 }
            );
        } else if (scenario === 'pii') {
            steps.push(
                { text: `[Planner] Goal: Redact document payload for legal compliance check`, type: 'info', delay: 300 }
            );

            if (piiEnabled) {
                steps.push(
                    { text: `[PII Auditor] Initializing zero-trust PII scrubbing context...`, type: 'info', delay: 700 },
                    { text: `[PII Auditor] Identifying Names, SSNs, and email addresses...`, type: 'info', delay: 1100 },
                    { text: `[PII Auditor] Redacted: "john.doe@company.com" -> "[REDACTED_EMAIL_1]"`, type: 'success', delay: 1500 },
                    { text: `[PII Auditor] Redacted: "John Doe" -> "[REDACTED_NAME_1]"`, type: 'success', delay: 1800 }
                );
            } else {
                steps.push(
                    { text: `[PII Auditor] Zero-Trust PII Masking is disabled. Plaintext payload allowed.`, type: 'warn', delay: 700 }
                );
            }

            if (ragEnabled) {
                steps.push(
                    { text: `[RAG] Fetching company policy compliance checklist from legal Vector index...`, type: 'info', delay: 2200 },
                    { text: `[RAG] Legal checklist verified. Payload adheres to Policy V2.`, type: 'success', delay: 2600 }
                );
            }

            steps.push(
                { text: `[Consensus] Verification complete. Payload safely exported to compliance sandbox.`, type: 'success', delay: 3000 }
            );
        } else if (scenario === 'route') {
            steps.push(
                { text: `[Planner] Goal: Select routing option for real-time customer support chat`, type: 'info', delay: 300 },
                { text: `[Router] Analysing prompt token size, complexity, and context window requirements...`, type: 'info', delay: 700 }
            );

            if (routingBias === 1) {
                steps.push(
                    { text: `[Router] Cost bias detected. Routing query to lightweight, local-edge model...`, type: 'success', delay: 1100 },
                    { text: `[Router] Selected model: Llama-3-8B-Instruct (Estimated savings: 65% vs GPT-4)`, type: 'success', delay: 1500 }
                );
            } else if (routingBias === 2) {
                steps.push(
                    { text: `[Router] Balanced bias detected. Checking latency & reasoning threshold...`, type: 'info', delay: 1100 },
                    { text: `[Router] Selected model: Claude 3.5 Haiku (Speed/Reasoning trade-off optimized)`, type: 'success', delay: 1500 }
                );
            } else if (routingBias === 3) {
                steps.push(
                    { text: `[Router] Speed bias detected. Routing to ultra-low latency inference cluster...`, type: 'success', delay: 1100 },
                    { text: `[Router] Selected model: Groq Llama-3-70B (Execution latency: 45ms)`, type: 'success', delay: 1500 }
                );
            }

            steps.push(
                { text: `[Consensus] Output returned to client interface successfully.`, type: 'success', delay: 1900 }
            );
        }

        // Execute step animations with delays
        steps.forEach((step) => {
            setTimeout(() => {
                setLogs((prev) => [...prev, { text: step.text, type: step.type }]);
            }, step.delay);
        });

        // Set finished state
        const totalDuration = steps[steps.length - 1].delay + 400;
        setTimeout(() => {
            setIsRunning(false);
        }, totalDuration);
    };

    return (
        <section className="section_simulator padding-global">
            <div className="container-large padding-section-medium">
                <div style={{ marginBottom: 'var(--space--48)' }}>
                    <div className="subheadline is-signal">Interactive Simulator</div>
                    <h2 style={{ marginTop: 'var(--space--16)' }}>Test Our Execution Pipeline.</h2>
                </div>

                <div className="simulator-grid">
                    {/* Controls Panel */}
                    <div className="simulator-panel">
                        {/* Scenario Dropdown */}
                        <div className="simulator-control-group">
                            <span className="simulator-label">Choose Scenario</span>
                            <select 
                                className="simulator-select"
                                value={scenario} 
                                onChange={(e) => setScenario(e.target.value)}
                                disabled={isRunning}
                            >
                                <option value="sql">Autonomous SQL & CRM Sync</option>
                                <option value="pii">Zero-Trust Document Redaction</option>
                                <option value="route">Dynamic Multi-LLM Routing</option>
                            </select>
                        </div>

                        {/* Sliders */}
                        <div className="simulator-control-group simulator-slider-wrapper">
                            <span className="simulator-label">Routing Objective</span>
                            <input 
                                type="range" 
                                className="simulator-slider"
                                min="1" 
                                max="3" 
                                value={routingBias}
                                onChange={(e) => setRoutingBias(Number(e.target.value))}
                                disabled={isRunning}
                            />
                            <div className="simulator-slider-labels">
                                <span style={{ color: routingBias === 1 ? 'var(--color--signal)' : 'inherit' }}>Cost</span>
                                <span style={{ color: routingBias === 2 ? 'var(--color--signal)' : 'inherit' }}>Balanced</span>
                                <span style={{ color: routingBias === 3 ? 'var(--color--signal)' : 'inherit' }}>Speed</span>
                            </div>
                        </div>

                        {/* Toggle 1: Graph RAG */}
                        <div 
                            className="simulator-toggle-container"
                            onClick={() => !isRunning && setRagEnabled(!ragEnabled)}
                        >
                            <span className="simulator-label" style={{ cursor: 'pointer' }}>Knowledge Graph RAG</span>
                            <div className={`simulator-toggle-switch ${ragEnabled ? 'is-active' : ''}`}>
                                <div className="simulator-toggle-handle" />
                            </div>
                        </div>

                        {/* Toggle 2: PII Redaction */}
                        <div 
                            className="simulator-toggle-container"
                            onClick={() => !isRunning && setPiiEnabled(!piiEnabled)}
                        >
                            <span className="simulator-label" style={{ cursor: 'pointer' }}>Zero-Trust PII Masking</span>
                            <div className={`simulator-toggle-switch ${piiEnabled ? 'is-active' : ''}`}>
                                <div className="simulator-toggle-handle" />
                            </div>
                        </div>

                        {/* Run Button */}
                        <button 
                            className="simulator-button"
                            onClick={runPipeline}
                            disabled={isRunning}
                        >
                            {isRunning ? 'Executing...' : 'Run Pipeline'}
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2.5 1.5L9.5 6L2.5 10.5V1.5Z" fill="currentColor"/>
                            </svg>
                        </button>
                    </div>

                    {/* Console & Telemetry */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {/* Telemetry Bar */}
                        <div className="telemetry-hud">
                            <div className="telemetry-item">
                                <span className="telemetry-label">Pipeline Latency</span>
                                <span className="telemetry-value" style={{ fontFamily: 'monospace' }}>{metrics.latency}</span>
                            </div>
                            <div className="telemetry-item">
                                <span className="telemetry-label">Pipeline Cost</span>
                                <span className="telemetry-value" style={{ fontFamily: 'monospace' }}>{metrics.cost}</span>
                            </div>
                            <div className="telemetry-item">
                                <span className="telemetry-label">Security Audit</span>
                                <span className={`badge-status ${piiEnabled ? 'is-pass' : 'is-warn'}`}>
                                    {metrics.security}
                                </span>
                            </div>
                        </div>

                        {/* Monospace Code Console */}
                        <div className="terminal-window">
                            <div className="terminal-header">
                                <div className="terminal-dots">
                                    <span className="terminal-dot is-red" />
                                    <span className="terminal-dot is-yellow" />
                                    <span className="terminal-dot is-green" />
                                </div>
                                <span className="terminal-title">trace_log.sh</span>
                            </div>
                            <div className="terminal-body">
                                {logs.map((log, idx) => (
                                    <div 
                                        key={idx} 
                                        className={`terminal-line ${
                                            log.type === 'command' ? 'is-command' :
                                            log.type === 'success' ? 'is-success' :
                                            log.type === 'warn' ? 'is-warn' :
                                            log.type === 'dim' ? 'is-dim' : ''
                                        }`}
                                    >
                                        {log.text}
                                    </div>
                                ))}
                                <div ref={terminalEndRef} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
