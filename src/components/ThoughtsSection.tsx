'use client';

import { motion } from 'framer-motion';
import { Quote, Lightbulb, Brain, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';

const ThoughtsSection = () => {
    const [currentThoughtIndex, setCurrentThoughtIndex] = useState(0);

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 }
    };

    const randomThoughts = [
        {
            thought: "Kenapa kita lebih mudah memberikan nasihat ke orang lain dibanding mengikuti nasihat untuk diri sendiri?",
            date: "3 days ago",
            mood: "🤔",
            category: "Self-reflection"
        },
        {
            thought: "Playlist yang sama bisa terasa berbeda tergantung cuaca dan mood. Music is really a time machine.",
            date: "1 week ago",
            mood: "🎵",
            category: "Music & Life"
        },
        {
            thought: "The best conversations happen when both people are genuinely curious about each other's perspectives.",
            date: "2 weeks ago",
            mood: "💭",
            category: "Human Connection"
        },
        {
            thought: "Kadang solusi terbaik adalah tidak melakukan apa-apa dan membiarkan waktu mengerjakan tugasnya.",
            date: "3 weeks ago",
            mood: "⏰",
            category: "Patience"
        }
    ];

    const favoriteQuotes = [
        {
            quote: "The best way to find out if you can trust somebody is to trust them.",
            author: "Ernest Hemingway",
            context: "On relationships and trust"
        },
        {
            quote: "What we think, we become.",
            author: "Buddha",
            context: "On mindfulness and self-awareness"
        },
        {
            quote: "The only way to do great work is to love what you do.",
            author: "Steve Jobs",
            context: "On passion and purpose"
        }
    ];

    const philosophies = [
        {
            title: "Authentic Connection",
            description: "Lebih baik punya sedikit hubungan yang dalam daripada banyak hubungan yang dangkal",
            emoji: "🤝"
        },
        {
            title: "Growth Mindset",
            description: "Every setback is a setup for a comeback. Kegagalan adalah bagian dari proses belajar",
            emoji: "🌱"
        },
        {
            title: "Present Moment",
            description: "The only moment we truly have is now. Make it count with intentional actions",
            emoji: "✨"
        }
    ];

    // Auto-rotate thoughts every 8 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentThoughtIndex((prev) => (prev + 1) % randomThoughts.length);
        }, 8000);

        return () => clearInterval(interval);
    }, [randomThoughts.length]);

    return (
        <section className="max-w-4xl mx-auto px-6 py-16" data-section="thoughts">
            <motion.div {...fadeInUp} className="space-y-12">
                {/* Header */}
                <div className="text-center space-y-4">
                    <motion.div
                        {...fadeInUp}
                        transition={{ duration: 0.8 }}
                        className="flex items-center justify-center space-x-3"
                    >
                        <Brain className="w-8 h-8 text-[var(--accent)]" />
                        <h2 className="font-serif text-3xl md:text-4xl text-[var(--foreground)]">
                            Random Thoughts & Quotes
                        </h2>
                    </motion.div>

                    <motion.p
                        {...fadeInUp}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-[var(--muted)] text-lg max-w-2xl mx-auto"
                    >
                        Thoughts yang muncul di kepala, quotes yang nyangkut di hati,
                        dan filosofi hidup yang terus berkembang.
                    </motion.p>
                </div>

                {/* Random Thoughts Carousel */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="space-y-6"
                >
                    <h3 className="font-serif text-xl text-[var(--foreground)] text-center flex items-center justify-center space-x-2">
                        <Lightbulb className="w-5 h-5 text-[var(--accent)]" />
                        <span>Random Thoughts</span>
                    </h3>

                    <div className="relative">
                        <motion.div
                            key={currentThoughtIndex}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="p-6 rounded-lg bg-[var(--card)] border border-[var(--border)] min-h-[120px] flex flex-col justify-center"
                        >
                            <div className="flex items-start space-x-4">
                                <span className="text-2xl">{randomThoughts[currentThoughtIndex].mood}</span>
                                <div className="flex-1">
                                    <p className="text-[var(--foreground)] text-lg italic mb-3">
                                        "{randomThoughts[currentThoughtIndex].thought}"
                                    </p>
                                    <div className="flex justify-between items-center text-sm text-[var(--muted)]">
                                        <span className="bg-[var(--accent)]/10 text-[var(--accent)] px-2 py-1 rounded">
                                            {randomThoughts[currentThoughtIndex].category}
                                        </span>
                                        <div className="flex items-center space-x-1">
                                            <Clock className="w-3 h-3" />
                                            <span>{randomThoughts[currentThoughtIndex].date}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Progress dots */}
                        <div className="flex justify-center space-x-2 mt-4">
                            {randomThoughts.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentThoughtIndex(index)}
                                    className={`w-2 h-2 rounded-full transition-colors duration-300 ${index === currentThoughtIndex
                                            ? 'bg-[var(--accent)]'
                                            : 'bg-[var(--border)]'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Favorite Quotes */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="space-y-6"
                >
                    <h3 className="font-serif text-xl text-[var(--foreground)] text-center flex items-center justify-center space-x-2">
                        <Quote className="w-5 h-5 text-[var(--accent)]" />
                        <span>Quotes That Stick</span>
                    </h3>

                    <div className="grid gap-4">
                        {favoriteQuotes.map((quote, index) => (
                            <motion.div
                                key={index}
                                {...fadeInUp}
                                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                                className="p-4 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors duration-300"
                            >
                                <blockquote className="text-[var(--foreground)] italic text-lg mb-2">
                                    "{quote.quote}"
                                </blockquote>
                                <div className="flex justify-between items-center text-sm text-[var(--muted)]">
                                    <cite className="not-italic font-medium">— {quote.author}</cite>
                                    <span className="bg-[var(--border)] px-2 py-1 rounded text-xs">
                                        {quote.context}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Life Philosophies */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="space-y-6"
                >
                    <h3 className="font-serif text-xl text-[var(--foreground)] text-center">Life Philosophies</h3>

                    <div className="grid md:grid-cols-3 gap-4">
                        {philosophies.map((philosophy, index) => (
                            <motion.div
                                key={index}
                                {...fadeInUp}
                                transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                                className="p-4 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors duration-300 text-center"
                            >
                                <div className="text-3xl mb-3">{philosophy.emoji}</div>
                                <h4 className="font-semibold text-[var(--foreground)] mb-2">{philosophy.title}</h4>
                                <p className="text-sm text-[var(--muted)]">{philosophy.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default ThoughtsSection;
