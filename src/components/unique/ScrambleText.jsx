import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const chars = '!<>-_\\/[]{}—=+*^?#________';

const ScrambleText = ({ text, delay = 0, duration = 0.8, autostart = true }) => {
    const [scrambled, setScrambled] = useState('');
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        if (!autostart) return;

        let frame = 0;
        let iteration = 0;
        let interval;

        const startTimeout = setTimeout(() => {
            interval = setInterval(() => {
                setScrambled(
                    text.split('')
                        .map((char, index) => {
                            if (index < iteration) {
                                return text[index];
                            }
                            return chars[Math.floor(Math.random() * chars.length)];
                        })
                        .join('')
                );

                if (iteration >= text.length) {
                    clearInterval(interval);
                    setIsComplete(true);
                }

                iteration += 1 / 3;
            }, 30);
        }, delay * 1000);

        return () => {
            clearTimeout(startTimeout);
            clearInterval(interval);
        };
    }, [text, delay, autostart]);

    return (
        <motion.span style={{ display: 'inline-block' }}>
            {scrambled || (isComplete ? text : '')}
        </motion.span>
    );
};

export default ScrambleText;
