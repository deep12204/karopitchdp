import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ setLoading }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2500); // Reduced delay slightly so it feels faster

        return () => clearTimeout(timer);
    }, [setLoading]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg-color)]"
            style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'var(--bg-color)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 9999,
            }}
        >
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}
            >
                {/* Logo Cube Animation */}
                <motion.div
                    animate={{ rotateY: [0, 180, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    style={{ width: '60px', height: '60px', transformStyle: 'preserve-3d' }}
                >
                    <svg viewBox="0 0 100 100" width="100%" height="100%">
                        {/* Top Face */}
                        <polygon points="50,10 85,30 50,50 15,30" fill="#915EFF" />
                        {/* Left Face */}
                        <polygon points="15,30 50,50 50,90 15,70" fill="#915EFF" />
                        {/* Right Face */}
                        <polygon points="85,30 50,50 50,90 85,70" fill="#0D0B2E" />
                    </svg>
                </motion.div>

                {/* Text Animation */}
                <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    style={{
                        fontSize: '2.5rem',
                        fontWeight: 800,
                        fontFamily: 'var(--font-outfit)',
                        color: 'var(--text-primary)',
                        letterSpacing: '2px',
                        display: 'flex',
                        alignItems: 'center'
                    }}
                >
                    KAR<motion.span
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        style={{ color: '#915EFF', margin: '0 2px' }}
                    >O</motion.span>STARTUP
                </motion.div>
            </motion.div>

            {/* Progress Bar */}
            <div style={{ marginTop: '2.5rem', width: '200px', height: '4px', background: 'var(--glass-border)', borderRadius: '4px', overflow: 'hidden' }}>
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                    style={{
                        height: '100%',
                        backgroundColor: 'var(--primary)',
                        borderRadius: '4px',
                    }}
                />
            </div>
        </motion.div>
    );
};

export default LoadingScreen;
