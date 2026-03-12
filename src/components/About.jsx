import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import ScrambleText from './unique/ScrambleText';

const About = () => {
    const cardRef = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e) => {
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = (mouseX / width) - 0.5;
        const yPct = (mouseY / height) - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <section id="about" className="section-padding relative" style={{ overflow: 'hidden' }}>

            <div className="container relative z-10">

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '4rem', alignItems: 'center' }} className="md:grid-cols-2">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        style={{ paddingRight: '2rem' }}
                    >
                        <h2 style={{ fontSize: '1rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                            About Karo Pitch
                        </h2>
                        <h3 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', marginBottom: '2rem' }}>
                            Bridging the gap for <br />
                            <span className="text-gradient-primary">
                                <ScrambleText text="Bharat's Builders." delay={0.5} />
                            </span>
                        </h3>
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2rem', maxWidth: '600px' }}>
                            Thousands of founders across Bharat are building incredible businesses but lack access to investors. Karo Pitch bridges this gap by connecting founders with investors through curated pitch events and a discovery platform.
                        </p>

                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {[
                                "Curated Pitch Events with Top VCs",
                                "Direct Access to Angel Networks",
                                "Mentorship & Startup Scaling Support"
                            ].map((item, idx) => (
                                <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.1rem' }}>
                                    <div style={{ padding: '0.2rem', borderRadius: '50%', background: 'var(--primary)', boxShadow: '0 0 10px var(--primary)' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        style={{ position: 'relative', perspective: '1000px' }}
                    >
                        {/* Illustration with 3D Tilt Effect */}
                        <motion.div
                            ref={cardRef}
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                            className="glass"
                            style={{
                                borderRadius: '24px',
                                position: 'relative',
                                overflow: 'hidden',
                                boxShadow: '0 20px 60px rgba(145,94,255,0.2)',
                                border: '1px solid var(--glass-border)',
                                rotateX,
                                rotateY,
                                transformStyle: 'preserve-3d'
                            }}
                        >
                            <img
                                src="/image.png"
                                alt="Startup pitch presentation"
                                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', borderRadius: '24px', transform: 'translateZ(20px)' }}
                            />
                            {/* Collaborative cursor overlays with Z-translation */}
                            {[
                                { name: 'Arjun', top: '22%', left: '35%', color: '#915EFF', delay: 0 },
                                { name: 'Priya', top: '48%', left: '55%', color: '#00D8FF', delay: 0.8 },
                                { name: 'Rahul', top: '72%', left: '25%', color: '#915EFF', delay: 1.5 },
                            ].map((cursor) => (
                                <motion.div
                                    key={cursor.name}
                                    style={{ position: 'absolute', top: cursor.top, left: cursor.left, pointerEvents: 'none', zIndex: 10, transform: 'translateZ(50px)' }}
                                    animate={{ x: [0, 12, -8, 0], y: [0, -10, 8, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, delay: cursor.delay, ease: 'easeInOut' }}
                                >
                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2 2L16 8L9 10L7 16L2 2Z" fill={cursor.color} stroke="white" strokeWidth="1.2" />
                                    </svg>
                                    <span style={{
                                        marginLeft: '12px', marginTop: '-4px',
                                        background: cursor.color, color: '#fff',
                                        fontSize: '0.65rem', padding: '2px 7px',
                                        borderRadius: '8px', whiteSpace: 'nowrap',
                                        display: 'block', fontWeight: 600,
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                                    }}>
                                        {cursor.name}
                                    </span>
                                </motion.div>
                            ))}
                            {/* Live badge */}
                            <div style={{ position: 'absolute', top: 12, right: 14, background: 'rgba(3,0,20,0.85)', backdropFilter: 'blur(10px)', borderRadius: '20px', padding: '4px 12px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 700, color: '#F3F4F4', boxShadow: '0 2px 8px rgba(0,0,0,0.2)', transform: 'translateZ(60px)' }}>
                                <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1.2, repeat: Infinity }} style={{ width: 7, height: 7, borderRadius: '50%', background: '#915EFF', display: 'inline-block' }} />
                                3 viewing live
                            </div>
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;

