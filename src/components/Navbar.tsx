'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

const Navbar = () => {
    const [theme, setTheme] = useState('dark');

    useEffect(() => {
        // Get saved theme from localStorage or default to dark
        const savedTheme = localStorage.getItem('theme') || 'dark';
        setTheme(savedTheme);
        document.documentElement.className = savedTheme;
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.className = newTheme;
    };

    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed top-0 left-0 right-0 z-50 bg-[var(--background)]/80 backdrop-blur-md border-b border-[var(--border)]"
        >
            <div className="max-w-4xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo/Name */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="flex items-center space-x-3"
                    >
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent)]/60 flex items-center justify-center">
                            <span className="text-[var(--background)] font-bold text-sm">N</span>
                        </div>
                        <div>
                            <h1 className="font-serif text-lg font-semibold text-[var(--foreground)]">
                                naen
                            </h1>
                            <p className="text-xs text-[var(--muted)] leading-none">
                                personal space
                            </p>
                        </div>
                    </motion.div>

                    {/* Theme Toggle */}
                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        onClick={toggleTheme}
                        className="relative p-2 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-all duration-300 group"
                        aria-label="Toggle theme"
                    >
                        <motion.div
                            animate={{ rotate: theme === 'dark' ? 0 : 180 }}
                            transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
                        >
                            {theme === 'dark' ? (
                                <Moon className="w-4 h-4 text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors duration-300" />
                            ) : (
                                <Sun className="w-4 h-4 text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors duration-300" />
                            )}
                        </motion.div>

                        {/* Tooltip */}
                        <div className="absolute -bottom-8 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                            <div className="bg-[var(--card)] border border-[var(--border)] rounded px-2 py-1 text-xs text-[var(--muted)] whitespace-nowrap">
                                {theme === 'dark' ? 'Switch to light' : 'Switch to dark'}
                            </div>
                        </div>
                    </motion.button>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
