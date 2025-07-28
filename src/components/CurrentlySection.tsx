'use client';

import { motion } from 'framer-motion';
import { Book, Play, Headphones, Star, Clock } from 'lucide-react';

const CurrentlySection = () => {
    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 }
    };

    const currentReads = [
        {
            title: "Atomic Habits",
            author: "James Clear",
            progress: 65,
            thoughts: "Mind-blowing insights tentang power of small changes",
            rating: 5
        },
        {
            title: "The Psychology of Money",
            author: "Morgan Housel",
            progress: 40,
            thoughts: "Perspective baru tentang hubungan emosi dan keuangan",
            rating: 4
        },
        {
            title: "Sapiens",
            author: "Yuval Noah Harari",
            progress: 25,
            thoughts: "Heavy tapi fascinating, butuh mood khusus untuk baca",
            rating: 4
        }
    ];

    const currentWatching = [
        {
            title: "The Bear",
            type: "Series",
            episode: "Season 3, Episode 5",
            thoughts: "Anxiety-inducing tapi somehow calming juga",
            mood: "🔥"
        },
        {
            title: "Studio Ghibli Films",
            type: "Movie Marathon",
            episode: "Rewatching Spirited Away",
            thoughts: "Comfort movies untuk weekend yang peaceful",
            mood: "🌿"
        }
    ];

    const currentPodcasts = [
        {
            title: "The Tim Ferriss Show",
            episode: "Tools of Titans Revisited",
            thoughts: "Productivity tips yang actually applicable",
            vibe: "🧠"
        },
        {
            title: "On Purpose with Jay Shetty",
            episode: "How to Find Your Purpose",
            thoughts: "Deep conversations untuk late night reflection",
            vibe: "💭"
        }
    ];

    return (
        <section className="max-w-4xl mx-auto px-6 py-16" data-section="currently">
            <motion.div {...fadeInUp} className="space-y-12">
                {/* Header */}
                <div className="text-center space-y-4">
                    <motion.h2
                        {...fadeInUp}
                        transition={{ duration: 0.8 }}
                        className="font-serif text-2xl md:text-3xl text-[var(--foreground)]"
                    >
                        Yang Lagi Aku Konsumsi Saat Ini
                    </motion.h2>

                    <motion.p
                        {...fadeInUp}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-[var(--muted)] text-lg max-w-2xl mx-auto"
                    >
                        Books, series, dan podcasts yang menemani hari-hariku lately
                    </motion.p>
                </div>

                {/* Currently Reading */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="space-y-6"
                >
                    <div className="flex items-center space-x-3">
                        <Book className="w-6 h-6 text-[var(--accent)]" />
                        <h3 className="font-serif text-xl text-[var(--foreground)]">Currently Reading</h3>
                    </div>

                    <div className="grid md:grid-cols-1 gap-4">
                        {currentReads.map((book, index) => (
                            <motion.div
                                key={index}
                                {...fadeInUp}
                                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                                className="p-4 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors duration-300"
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h4 className="font-semibold text-[var(--foreground)]">{book.title}</h4>
                                        <p className="text-sm text-[var(--muted)]">by {book.author}</p>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        {[...Array(book.rating)].map((_, i) => (
                                            <Star key={i} className="w-3 h-3 fill-[var(--accent)] text-[var(--accent)]" />
                                        ))}
                                    </div>
                                </div>

                                {/* Progress Bar */}
                                <div className="mb-3">
                                    <div className="flex justify-between text-xs text-[var(--muted)] mb-1">
                                        <span>Progress</span>
                                        <span>{book.progress}%</span>
                                    </div>
                                    <div className="w-full bg-[var(--border)] rounded-full h-2">
                                        <div
                                            className="bg-[var(--accent)] h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${book.progress}%` }}
                                        ></div>
                                    </div>
                                </div>

                                <p className="text-sm text-[var(--muted)] italic">"{book.thoughts}"</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Currently Watching */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="space-y-6"
                >
                    <div className="flex items-center space-x-3">
                        <Play className="w-6 h-6 text-[var(--accent)]" />
                        <h3 className="font-serif text-xl text-[var(--foreground)]">Currently Watching</h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        {currentWatching.map((show, index) => (
                            <motion.div
                                key={index}
                                {...fadeInUp}
                                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                                className="p-4 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors duration-300"
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h4 className="font-semibold text-[var(--foreground)]">{show.title}</h4>
                                        <p className="text-sm text-[var(--muted)]">{show.type} • {show.episode}</p>
                                    </div>
                                    <span className="text-lg">{show.mood}</span>
                                </div>
                                <p className="text-sm text-[var(--muted)] italic">"{show.thoughts}"</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Currently Listening */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="space-y-6"
                >
                    <div className="flex items-center space-x-3">
                        <Headphones className="w-6 h-6 text-[var(--accent)]" />
                        <h3 className="font-serif text-xl text-[var(--foreground)]">Podcast Rotation</h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        {currentPodcasts.map((podcast, index) => (
                            <motion.div
                                key={index}
                                {...fadeInUp}
                                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                                className="p-4 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors duration-300"
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h4 className="font-semibold text-[var(--foreground)]">{podcast.title}</h4>
                                        <p className="text-sm text-[var(--muted)]">{podcast.episode}</p>
                                    </div>
                                    <span className="text-lg">{podcast.vibe}</span>
                                </div>
                                <p className="text-sm text-[var(--muted)] italic">"{podcast.thoughts}"</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Update frequency note */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.9 }}
                    className="text-center pt-6"
                >
                    <div className="flex items-center justify-center space-x-2 text-[var(--muted)]">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">Updated mingguan, tergantung mood untuk sharing</span>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default CurrentlySection;
