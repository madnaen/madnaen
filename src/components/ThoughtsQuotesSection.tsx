'use client';

import { motion } from 'framer-motion';
import { Quote, Lightbulb, Brain, Sparkles, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';

const ThoughtsQuotesSection = () => {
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
        },
        {
            thought: "Books are just thoughts of strangers that somehow resonate perfectly with our inner voice.",
            date: "1 month ago",
            mood: "📚",
            category: "Reading & Learning"
        }
    ];

    const favoriteQuotes = [
        {
            quote: "The best way to find out if you can trust somebody is to trust them.",
            author: "Ernest Hemingway",
            context: "Currently learning about vulnerability and trust",
            resonance: "High"
        },
        {
            quote: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
            author: "Aristotle",
            context: "Atomic Habits chapter got me thinking about this",
            resonance: "Life-changing"
        },
        {
            quote: "The quieter you become, the more you are able to hear.",
            author: "Rumi",
            context: "Perfect for my current introspective phase",
            resonance: "Soul-deep"
        },
        {
            quote: "Not all those who wander are lost.",
            author: "J.R.R. Tolkien",
            context: "For times when I feel uncertain about direction",
            resonance: "Comforting"
        }
    ];

    const philosophies = [
        {
            title: "Slow Living Philosophy",
            description: "Life is not a race. Quality over quantity, depth over breadth.",
            emoji: "🐌"
        },
        {
            title: "Curiosity > Judgment",
            description: "Try to understand before trying to be understood.",
            emoji: "🔍"
        },
        {
            title: "Comfort Zone Expansion",
            description: "Growth happens just outside our comfort zone, not way outside.",
            emoji: "🌱"
        },
        {
            title: "Present Moment Awareness",
            description: "The only moment we truly have is now. Make it count.",
            emoji: "✨"
        }
    ];

    // Auto-rotate thoughts every 10 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentThoughtIndex((prev) => (prev + 1) % randomThoughts.length);
        }, 10000);
        return () => clearInterval(interval);
    }, [randomThoughts.length]);

    return (
        <section className="max-w-4xl mx-auto px-6 py-16" data-section="thoughts-quotes">
            <motion.div {...fadeInUp} className="space-y-12">
                {/* Header */}
                <div className="text-center space-y-4">
                    <motion.h2
                        {...fadeInUp}
                        transition={{ duration: 0.8 }}
                        className="font-serif text-2xl md:text-3xl text-[var(--foreground)]"
                    >
                        Random Thoughts & Collected Wisdom
                    </motion.h2>

                    <motion.p
                        {...fadeInUp}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-[var(--muted)] text-lg max-w-2xl mx-auto"
                    >
                        Pikiran-pikiran random, quotes yang resonates, dan filosofi hidup yang sedang dieksplorasi
                    </motion.p>
                </div>

                {/* Current Rotating Thought */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="bg-gradient-to-r from-[var(--accent)]/10 to-[var(--accent)]/5 p-6 rounded-xl border border-[var(--accent)]/20"
                >
                    <div className="flex items-start space-x-4">
                        <div className="p-2 rounded-lg bg-[var(--accent)]/20">
                            <Brain className="w-5 h-5 text-[var(--accent)]" />
                        </div>

                        <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                                <span className="text-xs text-[var(--accent)] font-medium uppercase tracking-wider">
                                    Current Thought
                                </span>
                                <span className="text-lg">{randomThoughts[currentThoughtIndex].mood}</span>
                            </div>

                            <motion.p
                                key={currentThoughtIndex}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-[var(--foreground)] font-medium mb-2"
                            >
                                {randomThoughts[currentThoughtIndex].thought}
                            </motion.p>

                            <div className="flex items-center space-x-4 text-xs text-[var(--muted)]">
                                <span>{randomThoughts[currentThoughtIndex].category}</span>
                                <span>•</span>
                                <span>{randomThoughts[currentThoughtIndex].date}</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Recent Random Thoughts */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="space-y-6"
                >
                    <div className="flex items-center space-x-3">
                        <Lightbulb className="w-6 h-6 text-[var(--accent)]" />
                        <h3 className="font-serif text-xl text-[var(--foreground)]">Recent Random Thoughts</h3>
                    </div>

                    <div className="space-y-3">
                        {randomThoughts.slice(1).map((thought, index) => (
                            <motion.div
                                key={index}
                                {...fadeInUp}
                                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                                className="p-4 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors duration-300"
                            >
                                <div className="flex items-start space-x-3">
                                    <span className="text-lg mt-1">{thought.mood}</span>
                                    <div className="flex-1">
                                        <p className="text-[var(--foreground)] mb-2">{thought.thought}</p>
                                        <div className="flex items-center space-x-4 text-xs text-[var(--muted)]">
                                            <span>{thought.category}</span>
                                            <span>•</span>
                                            <span>{thought.date}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Favorite Quotes */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="space-y-6"
                >
                    <div className="flex items-center space-x-3">
                        <Quote className="w-6 h-6 text-[var(--accent)]" />
                        <h3 className="font-serif text-xl text-[var(--foreground)]">Quotes That Hit Different</h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        {favoriteQuotes.map((quote, index) => (
                            <motion.div
                                key={index}
                                {...fadeInUp}
                                transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                                className="p-5 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors duration-300"
                            >
                                <blockquote className="text-[var(--foreground)] font-medium mb-3 italic">
                                    "{quote.quote}"
                                </blockquote>
                                <p className="text-sm text-[var(--accent)] mb-2">— {quote.author}</p>
                                <p className="text-xs text-[var(--muted)] mb-1">{quote.context}</p>
                                <span className="text-xs text-[var(--accent)] font-medium">
                                    Resonance: {quote.resonance}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Life Philosophies */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="space-y-6"
                >
                    <div className="flex items-center space-x-3">
                        <Sparkles className="w-6 h-6 text-[var(--accent)]" />
                        <h3 className="font-serif text-xl text-[var(--foreground)]">Current Life Philosophies</h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        {philosophies.map((philosophy, index) => (
                            <motion.div
                                key={index}
                                {...fadeInUp}
                                transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                                className="p-4 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors duration-300 text-center"
                            >
                                <span className="text-2xl mb-3 block">{philosophy.emoji}</span>
                                <h4 className="font-semibold text-[var(--foreground)] mb-2">{philosophy.title}</h4>
                                <p className="text-sm text-[var(--muted)]">{philosophy.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Update Note */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 1.0 }}
                    className="text-center pt-6"
                >
                    <div className="flex items-center justify-center space-x-2 text-[var(--muted)]">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">Thoughts updated whenever inspiration strikes</span>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default ThoughtsQuotesSection;
