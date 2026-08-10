'use client';

import React, { useMemo } from 'react';
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const initParticles = async (engine) => {
    await loadSlim(engine);
};

export default function ParticleField({ color = "#c8ff00", density = 80 }) {
    const options = useMemo(() => ({
        fullScreen: {
            enable: false,
        },
        background: {
            color: {
                value: "transparent",
            },
        },
        fpsLimit: 60, // Limit to 60 FPS for performance
        particles: {
            color: {
                value: color,
            },
            links: {
                enable: false,
            },
            move: {
                direction: "none",
                enable: true,
                outModes: {
                    default: "out",
                },
                random: true,
                speed: 0.3,
                straight: false,
            },
            number: {
                density: {
                    enable: true,
                    area: 1200,
                },
                value: density,
            },
            opacity: {
                value: { min: 0.02, max: 0.15 },
                animation: {
                    enable: true,
                    speed: 0.3,
                    sync: false
                }
            },
            size: {
                value: { min: 1.0, max: 2.0 },
            },
        },
        detectRetina: true,
    }), [color, density]);

    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}>
            <ParticlesProvider init={initParticles}>
                <Particles
                    id="tsparticles"
                    options={options}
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


