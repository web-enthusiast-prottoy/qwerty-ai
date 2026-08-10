'use client';

import React from 'react';

/**
 * SplitText — splits text into characters, words, or lines wrapped in
 * overflow:hidden masks for smooth GSAP reveal animations.
 * mode: 'words' | 'chars' | 'lines'
 */
export default function SplitText({ children, mode = 'words', className = '', as: Tag = 'span', lineClass = '' }) {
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
