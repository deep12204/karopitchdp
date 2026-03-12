import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Box, Smartphone, Factory, MapPin, Search } from 'lucide-react';
import ScrambleText from './unique/ScrambleText';
import Magnetic from './unique/Magnetic';

const categories = [
    { icon: <ShoppingBag size={28} />, title: "D2C Brands", desc: "Consumer brands building for the next billion users." },
    { icon: <Smartphone size={28} />, title: "Consumer Startups", desc: "Apps, services, and platforms for daily life." },
    { icon: <Box size={28} />, title: "MSMEs", desc: "Small and medium enterprises looking to scale." },
    { icon: <Search size={28} />, title: "SaaS Startups", desc: "Software solutions and B2B tech plays." },
    { icon: <Factory size={28} />, title: "Manufacturing", desc: "Innovative manufacturing businesses." },
    { icon: <MapPin size={28} />, title: "Bharat-focused", desc: "Solutions specifically for tier 2/3 cities & rural India." }
];

const WhoCanApply = () => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, scale: 0.9 },
        show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 200, damping: 20 } }
    };

    return (
        <section className="section-padding relative">
            <div className="container z-10 relative">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ fontSize: '1rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}
                    >
                        Eligibility
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
                    >
                        <ScrambleText text="Who Can" /> <span className="text-gradient">Apply</span>
                    </motion.h3>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}
                >
                    {categories.map((cat, idx) => (
                        <Magnetic key={idx} strength={0.15}>
                            <motion.div
                                variants={item}
                                className="glass"
                                style={{ padding: '2rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '1.5rem', cursor: 'default', height: '100%' }}
                                whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(145,94,255,0.1)', borderColor: 'var(--primary)' }}
                            >
                                <div style={{ width: '60px', height: '60px', borderRadius: '12px', background: 'rgba(145, 94, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                                    {cat.icon}
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{cat.title}</h4>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5 }}>{cat.desc}</p>
                                </div>
                            </motion.div>
                        </Magnetic>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default WhoCanApply;
