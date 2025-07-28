'use client';

import { motion } from 'framer-motion';
import { Heart, Users, Moon, Coffee, Book, Brain } from 'lucide-react';

const PersonalitySection = () => {
    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 }
    };

    const personalityTypes = [
        {
            type: "MBTI",
            result: "INFJ - The Advocate",
            description: "Idealistic, insightful, principled, and passionate about helping others",
            accuracy: "95%",
            icon: Brain,
            color: "text-purple-500"
        },
        {
            type: "Enneagram",
            result: "Type 4 - The Individualist",
            description: "Creative, emotionally deep, authentic, and seeks personal significance",
            accuracy: "90%",
            icon: Heart,
            color: "text-pink-500"
        },
        {
            type: "Love Language",
            result: "Quality Time + Words of Affirmation",
            description: "Values meaningful conversations and heartfelt expressions",
            accuracy: "100%",
            icon: Users,
            color: "text-blue-500"
        }
    ];

    const currentVibes = [
        {
            vibe: "Contemplative Seasons",
            description: "In a phase of deep reflection and internal exploration",
            emoji: "🌊",
            intensity: 85
        },
        {
            vibe: "Creative Curiosity",
            description: "Always eager to learn new things and explore ideas",
            emoji: "🎨",
            intensity: 75
        },
        {
            vibe: "Cozy Comfort",
            description: "Finding joy in simple, peaceful moments",
            emoji: "☕",
            intensity: 90
        },
        {
            vibe: "Social Selective",
            description: "Preferring quality over quantity in social interactions",
            emoji: "🤝",
            intensity: 70
        }
    ];

    const personalityQuirks = [
        {
            title: "Night Owl Tendencies",
            description: "Most creative and thoughtful during late evening hours",
            icon: Moon,
            time: "9 PM - 2 AM"
        },
        {
            title: "Routine Ritualist",
            description: "Morning coffee ritual and evening tea ceremony are sacred",
            icon: Coffee,
            time: "Daily essentials"
        },
        {
            title: "Deep Conversation Craver",
            description: "Small talk drains energy, meaningful talks energize",
            icon: Users,
            time: "Anytime"
        },
        {
            title: "Solitude Recharger",
            description: "Need alone time to process thoughts and emotions",
            icon: Book,
            time: "Weekend mornings"
        }
    ];

    const moodSpectrum = [
        { mood: "Introspective", color: "bg-purple-500", percentage: 30 },
        { mood: "Creative", color: "bg-pink-500", percentage: 25 },
        { mood: "Peaceful", color: "bg-blue-500", percentage: 20 },
        { mood: "Curious", color: "bg-green-500", percentage: 15 },
        { mood: "Melancholic", color: "bg-gray-500", percentage: 10 }
    ];

    return (
        <section className="max-w-4xl mx-auto px-6 py-16" data-section="personality">
            <motion.div {...fadeInUp} className="space-y-12">
                {/* Header */}
                <div className="text-center space-y-4">
                    <motion.h2
                        {...fadeInUp}
                        transition={{ duration: 0.8 }}
                        className="font-serif text-2xl md:text-3xl text-[var(--foreground)]"
                    >
                        Personality Deep Dive & Current Vibes
                    </motion.h2>

                    <motion.p
                        {...fadeInUp}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-[var(--muted)] text-lg max-w-2xl mx-auto"
                    >
                        A honest look into my personality types, current emotional state, and behavioral patterns
                    </motion.p>
                </div>

                {/* Personality Types */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="space-y-6"
                >
                    <h3 className="font-serif text-xl text-[var(--foreground)] text-center">Personality Assessment Results</h3>

                    <div className="space-y-4">
                        {personalityTypes.map((type, index) => (
                            <motion.div
                                key={index}
                                {...fadeInUp}
                                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                                className="p-5 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors duration-300"
                            >
                                <div className="flex items-start space-x-4">
                                    <div className="p-2 rounded-lg bg-[var(--accent)]/10">
                                        <type.icon className={`w-5 h-5 ${type.color}`} />
                                    </div>

                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h4 className="font-semibold text-[var(--foreground)]">{type.result}</h4>
                                                <p className="text-sm text-[var(--accent)]">{type.type}</p>
                                            </div>
                                            <span className="text-xs text-[var(--muted)] bg-[var(--border)] px-2 py-1 rounded">
                                                {type.accuracy} accurate
                                            </span>
                                        </div>
                                        <p className="text-sm text-[var(--muted)]">{type.description}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Current Vibes */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="space-y-6"
                >
                    <h3 className="font-serif text-xl text-[var(--foreground)] text-center">Current Emotional Landscape</h3>

                    <div className="grid md:grid-cols-2 gap-4">
                        {currentVibes.map((vibe, index) => (
                            <motion.div
                                key={index}
                                {...fadeInUp}
                                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                                className="p-4 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors duration-300"
                            >
                                <div className="flex items-start space-x-3 mb-3">
                                    <span className="text-xl">{vibe.emoji}</span>
                                    <div>
                                        <h4 className="font-semibold text-[var(--foreground)]">{vibe.vibe}</h4>
                                        <p className="text-sm text-[var(--muted)]">{vibe.description}</p>
                                    </div>
                                </div>

                                {/* Intensity bar */}
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-[var(--muted)]">
                                        <span>Intensity</span>
                                        <span>{vibe.intensity}%</span>
                                    </div>
                                    <div className="w-full bg-[var(--border)] rounded-full h-2">
                                        <motion.div
                                            className="bg-[var(--accent)] h-2 rounded-full"
                                            initial={{ width: "0%" }}
                                            animate={{ width: `${vibe.intensity}%` }}
                                            transition={{ duration: 1, delay: 0.7 + index * 0.1 }}
                                        ></motion.div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Personality Quirks */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="space-y-6"
                >
                    <h3 className="font-serif text-xl text-[var(--foreground)] text-center">Personality Quirks & Patterns</h3>

                    <div className="grid md:grid-cols-2 gap-4">
                        {personalityQuirks.map((quirk, index) => (
                            <motion.div
                                key={index}
                                {...fadeInUp}
                                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                                className="p-4 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors duration-300"
                            >
                                <div className="flex items-start space-x-3">
                                    <div className="p-2 rounded-lg bg-[var(--accent)]/10">
                                        <quirk.icon className="w-4 h-4 text-[var(--accent)]" />
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-[var(--foreground)] mb-1">{quirk.title}</h4>
                                        <p className="text-sm text-[var(--muted)] mb-2">{quirk.description}</p>
                                        <span className="text-xs text-[var(--accent)] font-medium">{quirk.time}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Mood Spectrum */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.9 }}
                    className="space-y-6"
                >
                    <h3 className="font-serif text-xl text-[var(--foreground)] text-center">Current Mood Distribution</h3>

                    <div className="p-6 rounded-lg bg-[var(--card)] border border-[var(--border)]">
                        <div className="space-y-4">
                            {moodSpectrum.map((mood, index) => (
                                <div key={index} className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[var(--foreground)]">{mood.mood}</span>
                                        <span className="text-[var(--muted)]">{mood.percentage}%</span>
                                    </div>
                                    <div className="w-full bg-[var(--border)] rounded-full h-2">
                                        <motion.div
                                            className={`${mood.color} h-2 rounded-full`}
                                            initial={{ width: "0%" }}
                                            animate={{ width: `${mood.percentage}%` }}
                                            transition={{ duration: 1, delay: 1.0 + index * 0.1 }}
                                        ></motion.div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Personal Philosophy */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 1.1 }}
                    className="text-center pt-6"
                >
                    <blockquote className="text-[var(--accent)] font-serif italic text-lg">
                        &ldquo;Authenticity is the daily practice of letting go of who we think we&apos;re supposed to be and embracing who we are&rdquo;
                    </blockquote>
                    <p className="text-sm text-[var(--muted)] mt-2">— Brené Brown</p>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default PersonalitySection;
