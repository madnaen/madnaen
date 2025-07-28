'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = () => {
    const [isLight, setIsLight] = useState(false); // Default adalah dark mode

    useEffect(() => {
        // Check if user has a preference
        const saved = localStorage.getItem('theme');
        const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

        if (saved) {
            const lightMode = saved === 'light';
            setIsLight(lightMode);
            document.documentElement.classList.toggle('light', lightMode);
            document.documentElement.classList.toggle('dark', !lightMode);
        } else {
            // Default ke dark mode kecuali sistem prefer light
            const shouldBeLight = prefersLight;
            setIsLight(shouldBeLight);
            document.documentElement.classList.toggle('light', shouldBeLight);
            document.documentElement.classList.toggle('dark', !shouldBeLight);
        }
    }, []);

    const toggleTheme = () => {
        const newTheme = !isLight;
        setIsLight(newTheme);

        // Update classes
        document.documentElement.classList.toggle('light', newTheme);
        document.documentElement.classList.toggle('dark', !newTheme);

        // Save to localStorage
        localStorage.setItem('theme', newTheme ? 'light' : 'dark');
    };

    return (
        <motion.button
            onClick={toggleTheme}
            className="fixed top-4 right-4 p-3 bg-[var(--card)] border border-[var(--border)] rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group z-40"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        >
            <motion.div
                className="relative w-5 h-5"
                initial={false}
                animate={{ rotate: isLight ? 0 : 180 }}
                transition={{ duration: 0.3 }}
            >
                {isLight ? (
                    <Sun className="w-5 h-5 text-[var(--accent)] group-hover:text-[var(--foreground)] transition-colors" />
                ) : (
                    <Moon className="w-5 h-5 text-[var(--accent)] group-hover:text-[var(--foreground)] transition-colors" />
                )}
            </motion.div>
        </motion.button>
    );
};

export default ThemeToggle;