'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const FloatingElements = () => {
    const [mounted, setMounted] = useState(false);

    // Prevent hydration mismatch by only rendering after mount
    useEffect(() => {
        setMounted(true);
    }, []);

    // Fixed values to prevent hydration mismatch
    const circles = [
        { width: 80, height: 90, left: 20, top: 15, duration: 15, delay: 0 },
        { width: 60, height: 70, left: 80, top: 25, duration: 18, delay: 2 },
        { width: 100, height: 85, left: 45, top: 70, duration: 12, delay: 4 },
        { width: 75, height: 95, left: 70, top: 80, duration: 20, delay: 1 },
        { width: 90, height: 80, left: 15, top: 60, duration: 16, delay: 3 },
        { width: 65, height: 75, left: 85, top: 45, duration: 14, delay: 5 },
    ];

    if (!mounted) {
        return null; // Prevent SSR rendering
    }

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {/* Floating circles */}
            {circles.map((circle, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full bg-[var(--accent)] opacity-5"
                    style={{
                        width: circle.width,
                        height: circle.height,
                        left: `${circle.left}%`,
                        top: `${circle.top}%`,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        x: [0, 10, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: circle.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: circle.delay,
                    }}
                />
            ))}

            {/* Gradient orbs */}
            <motion.div
                className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-[var(--accent)] to-transparent rounded-full opacity-5 blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                }}
            />

            <motion.div
                className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-tl from-[var(--accent-muted)] to-transparent rounded-full opacity-5 blur-3xl"
                animate={{
                    scale: [1.2, 1, 1.2],
                    rotate: [360, 180, 0],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear",
                }}
            />
        </div>
    );
};

export default FloatingElements;