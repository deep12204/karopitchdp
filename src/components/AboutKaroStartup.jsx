import React from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, TrendingUp, Newspaper } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';

const AnimatedCounter = ({ from, to, duration, suffix = "" }) => {
    const [count, setCount] = useState(from);
    const nodeRef = useRef(null);
    const isInView = useInView(nodeRef, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView) {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
                setCount(Math.floor(progress * (to - from) + from));
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }
    }, [isInView, from, to, duration]);

    return <span ref={nodeRef}>{count}{suffix}</span>;
};

const stats = [
    { icon: <Users size={24} />, num: 50000, suffix: "+", label: "Founders Community" },
    { icon: <TrendingUp size={24} />, num: 100, suffix: "+", label: "Startups Funded" },
    { icon: <Newspaper size={24} />, num: 2, suffix: "M+", label: "Monthly Readers" }
];

const AboutKaroStartup = () => {
    return (
        <section className="section-padding relative">
            <div className="container z-10 relative">
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '4rem', alignItems: 'center', '@media (min-width: 992px)': { gridTemplateColumns: '1fr 1fr' } }} className="md:grid-cols-2">

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="glass"
                        style={{ borderRadius: '24px', overflow: 'hidden', border: '1px solid var(--glass-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}
                    >
                        <div style={{ padding: '3rem', background: 'linear-gradient(180deg, rgba(46, 16, 101, 0.4) 0%, rgba(11, 4, 21, 0) 100%)' }}>
                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                                <span className="glass" style={{ padding: '0.4rem 1rem', borderRadius: '100px', fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600 }}>Media</span>
                                <span className="glass" style={{ padding: '0.4rem 1rem', borderRadius: '100px', fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 600 }}>Community</span>
                            </div>

                            <h3 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', lineHeight: 1.2 }}>
                                Backed by <span className="text-gradient">KaroStartup</span>
                            </h3>

                            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                                KaroPitch is powered by building India's fastest-growing startup media platform. We amplify founder stories, share ecosystem insights, and host the largest vibrant founder network.
                            </p>

                            <a href="#" className="btn btn-secondary glass">
                                Read Startup Stories
                            </a>
                        </div>
                    </motion.div>

                    {/* Stats Grid */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}
                    >
                        {stats.map((stat, idx) => (
                            <div
                                key={idx}
                                className="glass"
                                style={{ padding: '2rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
                            >
                                <div style={{ color: 'var(--primary)', marginBottom: '1rem', background: 'rgba(59, 130, 246, 0.1)', padding: '1rem', borderRadius: '50%' }}>
                                    {stat.icon}
                                </div>
                                <h4 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--primary)', fontWeight: 800, fontFamily: 'var(--font-outfit)' }}>
                                    <AnimatedCounter from={0} to={stat.num} duration={2} suffix={stat.suffix} />
                                </h4>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{stat.label}</p>
                            </div>
                        ))}
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default AboutKaroStartup;
