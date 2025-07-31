'use client';

import { motion } from 'framer-motion';
import { Quote, Lightbulb, Brain, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(res => res.json());

const ThoughtsSection = () => {
    const [currentThoughtIndex, setCurrentThoughtIndex] = useState(0);

    // Fetch thoughts from database
    const { data: thoughtsData } = useSWR('/api/admin/thoughts?active=true', fetcher);
    const thoughts = thoughtsData?.data || [];

    // Filter thoughts by category
    const randomThoughts = thoughts.filter((t: any) => t.category === 'general');
    const favoriteQuotes = thoughts.filter((t: any) => t.category === 'quote');
    const philosophies = thoughts.filter((t: any) => t.category === 'philosophy');

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 }
    };

    // Fallback data if database is empty
    const fallbackThoughts = [
        {
            id: 'fallback-1',
            content: "Kenapa kita lebih mudah memberikan nasihat ke orang lain dibanding mengikuti nasihat untuk diri sendiri?",
            createdAt: new Date().toISOString(),
            category: "general"
        },
        {
            id: 'fallback-2',
            content: "Playlist yang sama bisa terasa berbeda tergantung cuaca dan mood. Music is really a time machine.",
            createdAt: new Date().toISOString(),
            category: "general"
        },
        {
            id: 'fallback-3',
            content: "The best conversations happen when both people are genuinely curious about each other's perspectives.",
            createdAt: new Date().toISOString(),
            category: "general"
        },
        {
            id: 'fallback-4',
            content: "Kadang solusi terbaik adalah tidak melakukan apa-apa dan membiarkan waktu mengerjakan tugasnya.",
            createdAt: new Date().toISOString(),
            category: "general"
        }
    ];

    const fallbackQuotes = [
        {
            id: 'quote-1',
            content: "The only way to do great work is to love what you do.",
            author: "Steve Jobs",
            category: "quote"
        },
        {
            id: 'quote-2',
            content: "Life is what happens to you while you're busy making other plans.",
            author: "John Lennon",
            category: "quote"
        },
        {
            id: 'quote-3',
            content: "The best way to find out if you can trust somebody is to trust them.",
            author: "Ernest Hemingway",
            category: "quote"
        },
        {
            id: 'quote-4',
            content: "What we think, we become.",
            author: "Buddha",
            category: "quote"
        }
    ];

    const fallbackPhilosophies = [
        {
            id: 'philosophy-1',
            content: "Hidup adalah tentang menemukan keseimbangan antara ambisi dan kepuasan.",
            category: "philosophy"
        },
        {
            id: 'philosophy-2',
            content: "Kegagalan bukan lawan dari kesuksesan, tapi bagian dari prosesnya.",
            category: "philosophy"
        },
        {
            id: 'philosophy-3',
            content: "Authentic connections matter more than networking.",
            category: "philosophy"
        },
        {
            id: 'philosophy-4',
            content: "Growth happens when you're comfortable being uncomfortable.",
            category: "philosophy"
        }
    ];

    const displayThoughts = randomThoughts.length > 0 ? randomThoughts : fallbackThoughts;
    const displayQuotes = favoriteQuotes.length > 0 ? favoriteQuotes : fallbackQuotes;
    const displayPhilosophies = philosophies.length > 0 ? philosophies : fallbackPhilosophies;

    // Auto-rotate thoughts every 5 seconds
    useEffect(() => {
        if (displayThoughts.length > 1) {
            const interval = setInterval(() => {
                setCurrentThoughtIndex((prev) => (prev + 1) % displayThoughts.length);
            }, 5000);
            return () => clearInterval(interval);
        }
    }, [displayThoughts.length]);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - date.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) return 'yesterday';
        if (diffDays < 7) return `${diffDays} days ago`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
        return `${Math.floor(diffDays / 30)} months ago`;
    };

    return (
        <section id="thoughts" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 to-indigo-100 dark:from-purple-900/20 dark:to-indigo-900/20">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="flex justify-center mb-4">
                        <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-full">
                            <Brain className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                        </div>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        🧠 Thoughts, Quotes & Philosophies
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Random thoughts that cross my mind, favorite quotes that inspire me, and personal philosophies that guide my journey.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Random Thoughts */}
                    <motion.div
                        variants={fadeInUp}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
                    >
                        <div className="flex items-center mb-6">
                            <Lightbulb className="w-6 h-6 text-yellow-500 mr-2" />
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                Random Thoughts
                            </h3>
                        </div>

                        {displayThoughts.length > 0 && (
                            <div className="min-h-[200px] flex flex-col justify-between">
                                <motion.div
                                    key={currentThoughtIndex}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="flex-1"
                                >
                                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4">
                                        "{displayThoughts[currentThoughtIndex].content}"
                                    </p>

                                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                                        <div className="flex items-center">
                                            <Clock className="w-3 h-3 mr-1" />
                                            {displayThoughts[currentThoughtIndex].createdAt ?
                                                formatDate(displayThoughts[currentThoughtIndex].createdAt) :
                                                'recently'
                                            }
                                        </div>
                                        <span className="text-lg">🤔</span>
                                    </div>
                                </motion.div>

                                {displayThoughts.length > 1 && (
                                    <div className="flex justify-center mt-4 space-x-1">
                                        {displayThoughts.map((_, index) => (
                                            <button
                                                key={index}
                                                onClick={() => setCurrentThoughtIndex(index)}
                                                className={`w-2 h-2 rounded-full transition-colors ${index === currentThoughtIndex
                                                        ? 'bg-yellow-500'
                                                        : 'bg-gray-300 dark:bg-gray-600'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </motion.div>

                    {/* Favorite Quotes */}
                    <motion.div
                        variants={fadeInUp}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
                    >
                        <div className="flex items-center mb-6">
                            <Quote className="w-6 h-6 text-blue-500 mr-2" />
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                Favorite Quotes
                            </h3>
                        </div>

                        <div className="space-y-6 max-h-80 overflow-y-auto">
                            {displayQuotes.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="border-l-4 border-blue-500 pl-4"
                                >
                                    <p className="text-gray-700 dark:text-gray-300 text-sm italic mb-2">
                                        "{item.content}"
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        — {item.author}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Life Philosophies */}
                    <motion.div
                        variants={fadeInUp}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
                    >
                        <div className="flex items-center mb-6">
                            <Brain className="w-6 h-6 text-purple-500 mr-2" />
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                Life Philosophies
                            </h3>
                        </div>

                        <div className="space-y-4">
                            {displayPhilosophies.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-lg"
                                >
                                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                                        {item.content}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ThoughtsSection;
