import React from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle, Mic, TrendingUp } from 'lucide-react';

const steps = [
    {
        icon: <FileText size={32} />,
        title: "Apply with your pitch deck",
        desc: "Submit your startup details, traction, and the problem you are solving in Bharat."
    },
    {
        icon: <CheckCircle size={32} />,
        title: "Get shortlisted",
        desc: "Our team reviews your application. Top startups are selected for the curation phase."
    },
    {
        icon: <Mic size={32} />,
        title: "Pitch live to investors",
        desc: "Present your vision directly to a panel of India’s top VCs and Angel Networks."
    },
    {
        icon: <TrendingUp size={32} />,
        title: "Raise & Scale",
        desc: "Close your funding round and get support from the KaroStartup ecosystem."
    }
];

const HowItWorks = () => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 50 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    return (
        <section id="how-it-works" className="section-padding relative">
            <div className="container relative z-10">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ fontSize: '1rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}
                    >
                        Process
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
                    >
                        How <span className="text-gradient">Karo Pitch</span> Works
                    </motion.h3>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem', position: 'relative' }}
                >
                    {/* Connecting line for desktop */}
                    <div className="md:block hidden" style={{ position: 'absolute', top: '50px', left: '10%', right: '10%', height: '2px', background: 'linear-gradient(90deg, transparent, var(--glass-border), transparent)', zIndex: 0 }} />

                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            variants={item}
                            style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
                        >
                            <motion.div
                                className="glass"
                                style={{ width: '100px', height: '100px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--primary)', border: '2px solid var(--primary)', background: 'rgba(133, 57, 83, 0.08)' }}
                                whileHover={{ y: -10, scale: 1.05, boxShadow: '0 10px 30px -10px var(--primary)' }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                {step.icon}
                            </motion.div>

                            <div style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '16px', padding: '1.5rem', flex: 1, width: '100%', backdropFilter: 'blur(12px)' }}>
                                <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600, marginBottom: '0.5rem', letterSpacing: '0.1em' }}>STEP 0{idx + 1}</div>
                                <h4 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{step.title}</h4>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>{step.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default HowItWorks;
