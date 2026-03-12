import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Send } from 'lucide-react';
import AnimatedTypography from './AnimatedTypography';
import ScrambleText from './unique/ScrambleText';
import Magnetic from './unique/Magnetic';

const CTASection = () => {
    return (
        <section className="section-padding relative text-center" style={{ overflow: 'hidden' }}>

            {/* Dynamic Animated Gradient Background */}
            <motion.div
                className="absolute inset-0 bg-gradient-spot bg-spot-1"
                style={{ left: '50%', transform: 'translate(-50%, -50%)', top: '50%', background: 'var(--secondary)' }}
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute inset-0 bg-gradient-spot bg-spot-2"
                style={{ left: '50%', transform: 'translate(-50%, -50%)', top: '50%', background: 'rgba(59, 130, 246, 0.4)' }}
                animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />

            <div className="container relative z-10" style={{ maxWidth: '800px' }}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="glass"
                    style={{ padding: '4rem 2rem', borderRadius: '32px', border: '1px solid rgba(255, 255, 255, 0.1)', boxShadow: '0 40px 80px rgba(0,0,0,0.5)', background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.1) 100%)', backdropFilter: 'blur(20px)', color: 'var(--text-primary)' }}
                >
                    <div style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', lineHeight: 1.1, fontWeight: 800, fontFamily: 'var(--font-outfit)' }}>
                        <ScrambleText text="Ready to Pitch" delay={0.2} />
                        <br />
                        <span className="text-gradient">Your Startup?</span>
                    </div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '3rem', maxWidth: '500px', marginInline: 'auto' }}
                    >
                        Join Karo Pitch and present your startup to India’s leading investors. Apply today for our next curated event.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
                    >
                        <Magnetic strength={0.3}>
                            <motion.button
                                className="btn btn-primary"
                                style={{ fontSize: '1.1rem', padding: '1rem 2.5rem', background: 'linear-gradient(135deg, var(--accent) 0%, var(--primary) 100%)', boxShadow: '0 0 20px rgba(145, 94, 255, 0.5)' }}
                                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(145, 94, 255, 0.8)' }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Apply Now <ArrowRight size={20} />
                            </motion.button>
                        </Magnetic>
                        <Magnetic strength={0.3}>
                            <motion.button
                                className="btn btn-secondary glass"
                                style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Send size={20} /> Partner With Us
                            </motion.button>
                        </Magnetic>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTASection;
