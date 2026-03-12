import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, Wallet, ShoppingCart } from 'lucide-react';

const startups = [
    {
        name: "FarmConnect",
        category: "AgriTech",
        desc: "Platform connecting farmers directly to markets, ensuring fair pricing and reducing wastage.",
        icon: <Sprout size={32} />
    },
    {
        name: "FinWise",
        category: "FinTech, AI",
        desc: "AI-powered personal finance app tailored for first-time internet users in Bharat.",
        icon: <Wallet size={32} />
    },
    {
        name: "BharatCart",
        category: "E-commerce",
        desc: "Hyper-local e-commerce network enabling rural retail stores to digitize inventory.",
        icon: <ShoppingCart size={32} />
    }
];

const FeaturedStartups = () => {
    return (
        <section id="startups" className="section-padding relative">
            <div className="container relative z-10">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ fontSize: '1rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}
                    >
                        Portfolio
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
                    >
                        Featured <span className="text-gradient">Startups</span>
                    </motion.h3>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {startups.map((startup, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: idx * 0.15 }}
                            className="glass"
                            style={{ padding: '2rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', overflow: 'hidden' }}
                            whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.4)', borderColor: 'rgba(255,255,255,0.2)' }}
                        >
                            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, var(--secondary), var(--primary))' }} />

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'rgba(133, 57, 83, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                                    {startup.icon}
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>{startup.name}</h4>
                                    <span style={{ fontSize: '0.8rem', padding: '0.2rem 0.6rem', borderRadius: '100px', background: 'rgba(251, 146, 60, 0.1)', color: 'var(--accent)' }}>{startup.category}</span>
                                </div>
                            </div>

                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, flex: 1 }}>
                                {startup.desc}
                            </p>

                            <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem' }}>
                                <a href="#" style={{ color: 'var(--primary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    View Profile <span style={{ fontSize: '1.2rem', lineHeight: 1 }}>→</span>
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedStartups;
