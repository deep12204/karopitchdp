import React from 'react';
import { motion } from 'framer-motion';

const KineticMarquee = ({ text, speed = 20, reverse = false, color = 'var(--primary)' }) => {
    return (
        <div style={{
            width: '100%',
            overflow: 'hidden',
            background: 'rgba(13, 11, 46, 0.6)',
            padding: '1.5rem 0',
            borderY: '1px solid var(--glass-border)',
            display: 'flex',
            whiteSpace: 'nowrap',
            transform: 'rotate(-1deg)',
            margin: '4rem 0',
            position: 'relative',
            zIndex: 5,
            backdropFilter: 'blur(10px)',
        }}>
            <motion.div
                initial={{ x: reverse ? '-100%' : '0%' }}
                animate={{ x: reverse ? '0%' : '-100%' }}
                transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
                style={{
                    display: 'flex',
                    flexShrink: 0,
                    gap: '4rem',
                    paddingRight: '4rem'
                }}
            >
                {[...Array(10)].map((_, i) => (
                    <span key={i} style={{
                        fontSize: '2rem',
                        fontWeight: 900,
                        textTransform: 'uppercase',
                        color: color,
                        letterSpacing: '0.1em',
                        fontFamily: 'var(--font-outfit)',
                        WebkitTextStroke: i % 2 === 0 ? 'none' : `1px ${color}`,
                        color: i % 2 === 0 ? color : 'transparent',
                    }}>
                        {text}
                    </span>
                ))}
            </motion.div>
            <motion.div
                initial={{ x: reverse ? '-100%' : '0%' }}
                animate={{ x: reverse ? '0%' : '-100%' }}
                transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
                style={{
                    display: 'flex',
                    flexShrink: 0,
                    gap: '4rem',
                    paddingRight: '4rem'
                }}
            >
                {[...Array(10)].map((_, i) => (
                    <span key={i} style={{
                        fontSize: '2rem',
                        fontWeight: 900,
                        textTransform: 'uppercase',
                        color: color,
                        letterSpacing: '0.1em',
                        fontFamily: 'var(--font-outfit)',
                        WebkitTextStroke: i % 2 === 0 ? 'none' : `1px ${color}`,
                        color: i % 2 === 0 ? color : 'transparent',
                    }}>
                        {text}
                    </span>
                ))}
            </motion.div>
        </div>
    );
};

export default KineticMarquee;
