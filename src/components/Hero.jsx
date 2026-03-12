import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import AnimatedTypography from './AnimatedTypography';
import ScrambleText from './unique/ScrambleText';
import Magnetic from './unique/Magnetic';

const Hero = () => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
    };

    return (
        <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', position: 'relative' }}>

            {/* Background handled by AmbientBackground in App */}

            <div className="container relative z-10" style={{ textAlign: 'center', maxWidth: '900px' }}>
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                >
                    <motion.div variants={item} style={{ marginBottom: '1.5rem' }}>
                        <span className="glass" style={{ padding: '0.4rem 1rem', borderRadius: '100px', fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(251, 146, 60, 0.3)' }}>
                            <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--accent)', display: 'inline-block' }} className="animate-pulse"></span>
                            Now Accepting Applications for Winter 2026
                        </span>
                    </motion.div>

                    {/* Staggered Heading with Expressive Typography */}
                    <div style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)', marginBottom: '1.5rem', letterSpacing: '-0.02em', lineHeight: 1.1, fontWeight: 800, fontFamily: 'var(--font-outfit)', color: 'var(--text-primary)' }}>
                        <ScrambleText text="Pitch Your Startup to" delay={0.2} />
                        <br />
                        <motion.span
                            variants={item}
                            className="text-gradient-primary glitch"
                            data-text="India’s Top Investors."
                            style={{ display: 'inline-block', marginTop: '0.2em' }}
                        >
                            India’s Top Investors.
                        </motion.span>
                    </div>

                    <motion.p
                        variants={item}
                        style={{ fontSize: 'clamp(1.1rem, 2vw, 1.35rem)', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '700px', marginInline: 'auto', lineHeight: 1.6 }}
                    >
                        Karo Pitch is a platform where founders from across India can pitch their startups, connect with investors, and raise funding through curated pitch events.
                    </motion.p>

                    <motion.div variants={item} style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Magnetic strength={0.3}>
                            <motion.button
                                className="btn btn-primary"
                                style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Apply to Pitch <ArrowRight size={20} />
                            </motion.button>
                        </Magnetic>
                        <Magnetic strength={0.3}>
                            <motion.button
                                className="btn btn-secondary glass"
                                style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Play size={20} fill="currentColor" /> Explore Startups
                            </motion.button>
                        </Magnetic>
                    </motion.div>

                    {/* Social Proof */}
                    <motion.div
                        variants={item}
                        style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}
                    >
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Backed by industry leaders</p>
                        <div style={{ display: 'flex', gap: '3rem', opacity: 0.6, flexWrap: 'wrap', justifyContent: 'center', mixBlendMode: 'plus-lighter' }}>
                            {/* Logos placeholders */}
                            {['Y Combinator', 'Sequoia', 'Nexus', 'Blume', 'Accel'].map(name => (
                                <span key={name} style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-outfit)', fontSize: '1.2rem', fontWeight: 700 }}>{name}</span>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
