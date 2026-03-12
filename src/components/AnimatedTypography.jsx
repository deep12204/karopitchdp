import React from 'react';
import { motion } from 'framer-motion';

export const AnimatedTypography = ({
    text,
    el: Wrapper = 'p',
    className,
    style,
    once = true,
    delay = 0
}) => {
    // Split words to animate independently
    const words = text.split(" ");

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: delay * i },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 40,
        },
    };

    return (
        <Wrapper className={className} style={{ ...style, display: 'inline-block', overflow: 'hidden' }}>
            <motion.span
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once }}
                style={{ display: 'inline-flex', flexWrap: 'wrap' }}
            >
                {words.map((word, index) => (
                    <motion.span
                        variants={child}
                        key={index}
                        style={{ marginRight: '0.25em', display: 'inline-block' }}
                    >
                        {word}
                    </motion.span>
                ))}
            </motion.span>
        </Wrapper>
    );
};

export default AnimatedTypography;
