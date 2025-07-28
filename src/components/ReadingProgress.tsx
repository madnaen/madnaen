'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const ReadingProgress = () => {
    const [scrollProgress, setScrollProgress] = useState(0);
    const [currentSection, setCurrentSection] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (window.scrollY / totalHeight) * 100;
            setScrollProgress(progress);

            // Detect current section
            const sections = [
                { id: 'about', name: 'About Me' },
                { id: 'currently', name: 'Currently' },
                { id: 'music', name: 'Music' },
                { id: 'status', name: 'Status' },
                { id: 'interests', name: 'Interests' },
                { id: 'window', name: 'Window' },
                { id: 'goals', name: 'Goals 2025' },
                { id: 'connect', name: 'Connect' },
                { id: 'thoughts', name: 'Thoughts' },
                { id: 'personality', name: 'Personality' },
                { id: 'recommendations', name: 'Recommendations' },
                { id: 'footer', name: 'Footer' }
            ];

            const scrollPosition = window.scrollY + window.innerHeight / 2;

            for (let i = sections.length - 1; i >= 0; i--) {
                const element = document.querySelector(`[data-section="${sections[i].id}"]`);
                if (element && element.getBoundingClientRect().top + window.scrollY <= scrollPosition) {
                    setCurrentSection(sections[i].name);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Initial call

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Section Bullet Progress */}
            <motion.div
                className="fixed right-4 z-40 hidden md:block"
                style={{ top: 'calc(50% - 1rem)' }} // Sedikit ke atas dari center untuk menghindari overlap
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
            >
                <div className="flex flex-col space-y-3">
                    {[
                        { id: 'about', name: 'About Me' },
                        { id: 'interests', name: 'Interests' },
                        { id: 'currently', name: 'Currently' },
                        { id: 'music', name: 'Music' },
                        { id: 'status', name: 'Status' },
                        { id: 'window', name: 'Window' },
                        { id: 'thoughts', name: 'Thoughts' },
                        { id: 'recommendations', name: 'Recommendations' },
                        { id: 'goals', name: 'Goals 2025' },
                        { id: 'footer', name: 'Footer' }
                    ].map((section, index) => {
                        const isActive = currentSection === section.name;
                        const isPassed = scrollProgress > (index / 10) * 100;

                        return (
                            <motion.div
                                key={section.id}
                                className="relative group"
                                whileHover={{ scale: 1.2 }}
                                transition={{ duration: 0.2 }}
                            >
                                {/* Bullet Point */}
                                <div
                                    className={`w-3 h-3 rounded-full border-2 transition-all duration-300 cursor-pointer ${isActive
                                        ? 'bg-[var(--accent)] border-[var(--accent)] shadow-lg shadow-[var(--accent)]/30'
                                        : isPassed
                                            ? 'bg-[var(--accent)] border-[var(--accent)]'
                                            : 'bg-transparent border-[var(--border)] hover:border-[var(--accent)]'
                                        }`}
                                    onClick={() => {
                                        const element = document.querySelector(`[data-section="${section.id}"]`);
                                        if (element) {
                                            element.scrollIntoView({ behavior: 'smooth' });
                                        }
                                    }}
                                />

                                {/* Tooltip */}
                                <motion.div
                                    className="absolute right-5 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                                    initial={{ opacity: 0, x: 10 }}
                                    whileHover={{ opacity: 1, x: 0 }}
                                >
                                    <span className="text-xs text-[var(--muted)] font-medium bg-[var(--card)] px-2 py-1 rounded border border-[var(--border)] shadow-sm whitespace-nowrap">
                                        {section.name}
                                    </span>
                                </motion.div>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>
        </>
    );
};

export default ReadingProgress;