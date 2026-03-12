import React, { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

// Interactive blob that follows mouse with spring physics
const InteractiveBlob = ({ mouseX, mouseY, color, size, delay }) => {
    const springConfig = { damping: 25, stiffness: 150 };
    const x = useSpring(mouseX, springConfig);
    const y = useSpring(mouseY, springConfig);

    return (
        <motion.div
            style={{
                position: 'fixed',
                width: size,
                height: size,
                background: color,
                borderRadius: '50%',
                filter: 'blur(100px)',
                opacity: 0.2,
                pointerEvents: 'none',
                x,
                y,
                left: -size / 2,
                top: -size / 2,
                zIndex: 0,
            }}
            animate={{
                scale: [1, 1.1, 1],
                borderRadius: ['50%', '40% 60% 70% 30% / 40% 50% 60% 40%', '50%'],
            }}
            transition={{
                duration: 8,
                repeat: Infinity,
                delay,
                ease: 'easeInOut',
            }}
        />
    );
};

// Canvas-based particles
const ParticleCanvas = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const onResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', onResize);

        const style = getComputedStyle(document.documentElement);
        const primaryColor = style.getPropertyValue('--primary').trim() || '#915EFF';

        const NUM = 45;
        const particles = Array.from({ length: NUM }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 2 + 0.5,
            dx: (Math.random() - 0.5) * 0.3,
            dy: (Math.random() - 0.5) * 0.3,
            alpha: Math.random() * 0.3 + 0.1,
        }));

        let frame;
        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            particles.forEach((p) => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = primaryColor;
                ctx.globalAlpha = p.alpha;
                ctx.fill();
                p.x += p.dx;
                p.y += p.dy;
                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;
            });
            frame = requestAnimationFrame(draw);
        };
        draw();

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('resize', onResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 0,
                opacity: 0.4,
            }}
        />
    );
};

const AmbientBackground = () => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    useEffect(() => {
        const handleMouseMove = (e) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <div
            aria-hidden="true"
            style={{ position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden', pointerEvents: 'none' }}
        >
            <ParticleCanvas />

            {/* Mesh Gradient Blobs that follow mouse */}
            <InteractiveBlob mouseX={mouseX} mouseY={mouseY} color="var(--primary)" size={700} delay={0} />
            <InteractiveBlob mouseX={mouseX} mouseY={mouseY} color="var(--accent)" size={500} delay={2} />
            <InteractiveBlob mouseX={mouseX} mouseY={mouseY} color="var(--secondary)" size={600} delay={4} />

            {/* Static accent blobs for some constant depth */}
            <motion.div
                style={{
                    position: 'absolute',
                    top: '20%',
                    right: '-10%',
                    width: '400px',
                    height: '400px',
                    background: 'var(--primary)',
                    borderRadius: '50%',
                    filter: 'blur(120px)',
                    opacity: 0.1,
                }}
                animate={{
                    y: [0, 50, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{ duration: 15, repeat: Infinity }}
            />
        </div>
    );
};

export default AmbientBackground;

