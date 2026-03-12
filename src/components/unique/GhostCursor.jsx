import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const GhostCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
    const cursorX = useSpring(0, springConfig);
    const cursorY = useSpring(0, springConfig);

    useEffect(() => {
        const moveMouse = (e) => {
            cursorX.set(e.clientX - 16);
            cursorY.set(e.clientY - 16);
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        const handleHover = (e) => {
            if (e.target.closest('button, a, .glass')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', moveMouse);
        window.addEventListener('mouseover', handleHover);

        return () => {
            window.removeEventListener('mousemove', moveMouse);
            window.removeEventListener('mouseover', handleHover);
        };
    }, [cursorX, cursorY]);

    return (
        <motion.div
            style={{
                position: 'fixed',
                left: 0,
                top: 0,
                width: 32,
                height: 32,
                borderRadius: '50%',
                border: '1px solid var(--primary)',
                pointerEvents: 'none',
                zIndex: 10000,
                x: cursorX,
                y: cursorY,
                mixBlendMode: 'difference',
            }}
            animate={{
                scale: isHovering ? 2 : 1,
                backgroundColor: isHovering ? 'var(--primary)' : 'rgba(145, 94, 255, 0)',
                opacity: 0.8,
            }}
        >
            {/* Inner dot */}
            <div style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 4,
                height: 4,
                background: 'var(--accent)',
                borderRadius: '50%',
                transform: 'translate(-50%, -50%)',
            }} />
        </motion.div>
    );
};

export default GhostCursor;
