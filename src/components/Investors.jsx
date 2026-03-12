import React from 'react';
import { motion } from 'framer-motion';

const investors = [
    {
        name: "Rajan Anandan",
        fund: "Peak XV Partners",
        focus: "Early Stage, SaaS",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
        name: "Vani Kola",
        fund: "Kalaari Capital",
        focus: "D2C, Consumer Tech",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
        name: "Anand Lunia",
        fund: "India Quotient",
        focus: "Bharat, FinTech",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
        name: "Siddarth Pai",
        fund: "3one4 Capital",
        focus: "DeepTech, B2B",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200"
    }
];

const Investors = () => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <section id="investors" className="section-padding relative">
            <div className="container relative z-10">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ fontSize: '1rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}
                    >
                        Investors
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
                    >
                        Meet Investors Looking for the <span className="text-gradient">Next Big Startup.</span>
                    </motion.h3>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}
                >
                    {investors.map((inv, idx) => (
                        <motion.div
                            key={idx}
                            variants={item}
                            className="glass"
                            style={{ padding: '2rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
                            whileHover={{
                                y: -10,
                                boxShadow: '0 20px 40px rgba(59, 130, 246, 0.2)',
                                borderColor: 'var(--primary)'
                            }}
                        >
                            <div style={{ width: '100px', height: '100px', borderRadius: '50%', overflow: 'hidden', marginBottom: '1.5rem', border: '2px solid var(--glass-border)' }}>
                                <img src={inv.image} alt={inv.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <h4 style={{ fontSize: '1.25rem', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>{inv.name}</h4>
                            <div style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem' }}>{inv.fund}</div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Focus: {inv.focus}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Investors;
