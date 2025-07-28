'use client';

import { motion } from 'framer-motion';
import { Music, ExternalLink, Heart } from 'lucide-react';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const MusicSection = () => {
    const { data: nowPlaying } = useSWR('/api/spotify/now-playing', fetcher, {
        refreshInterval: 30000, // Refresh every 30 seconds
    });

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 }
    };

    const fallbackTrack = {
        title: "Vienna",
        artist: "Billy Joel",
        album: "The Stranger",
        mood: "Contemplative evening vibes - perfect for introspective moments",
        isPlaying: false
    };

    const currentTrack = nowPlaying?.isPlaying ? nowPlaying : fallbackTrack;

    const favoritePlaylists = [
        {
            name: "Rainy Day Reads",
            description: "Lo-fi and indie folk untuk menemani baca buku",
            tracks: 47,
            vibe: "🌧️",
            mood: "Cozy & Focused"
        },
        {
            name: "3AM Thoughts",
            description: "Deep cuts untuk malam-malam reflektif",
            tracks: 32,
            vibe: "🌙",
            mood: "Introspective"
        },
        {
            name: "Sunday Morning Coffee",
            description: "Soft acoustic dan jazz untuk weekend yang slow",
            tracks: 28,
            vibe: "☕",
            mood: "Peaceful"
        }
    ];

    return (
        <section className="max-w-4xl mx-auto px-6 py-16" data-section="music">
            <motion.div {...fadeInUp} className="space-y-12">
                {/* Header */}
                <div className="text-center space-y-4">
                    <motion.div
                        {...fadeInUp}
                        transition={{ duration: 0.8 }}
                        className="flex items-center justify-center space-x-3"
                    >
                        <Music className="w-8 h-8 text-[var(--accent)]" />
                        <h2 className="font-serif text-3xl md:text-4xl text-[var(--foreground)]">
                            Soundtrack Kehidupan
                        </h2>
                    </motion.div>

                    <motion.p
                        {...fadeInUp}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-[var(--muted)] text-lg max-w-2xl mx-auto"
                    >
                        Musik yang menemani mood, aktivitas, dan momen-momen spesial saat ini.
                    </motion.p>
                </div>

                {/* Now Playing / Recently Played */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="bg-gradient-to-r from-[var(--accent)]/10 to-[var(--accent)]/5 p-6 rounded-xl border border-[var(--accent)]/20"
                >
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                            <div className="relative">
                                <Music className="w-6 h-6 text-[var(--accent)]" />
                                {currentTrack.isPlaying && (
                                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                )}
                            </div>
                            <h3 className="font-serif text-xl text-[var(--foreground)]">
                                {currentTrack.isPlaying ? "Now Playing on Spotify" : "Recently Played"}
                            </h3>
                        </div>

                        {currentTrack.songUrl && (
                            <a
                                href={currentTrack.songUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[var(--accent)] hover:text-[var(--foreground)] transition-colors duration-300"
                            >
                                <ExternalLink className="w-4 h-4" />
                            </a>
                        )}
                    </div>

                    <div className="flex items-center space-x-4">
                        {currentTrack.albumImageUrl && (
                            <img
                                src={currentTrack.albumImageUrl}
                                alt={`${currentTrack.album} cover`}
                                className="w-16 h-16 rounded-lg object-cover"
                            />
                        )}
                        <div className="flex-1">
                            <h4 className="font-semibold text-[var(--foreground)] text-lg">{currentTrack.title}</h4>
                            <p className="text-[var(--muted)]">by {currentTrack.artist}</p>
                            {currentTrack.album && (
                                <p className="text-[var(--muted)] text-sm">from {currentTrack.album}</p>
                            )}
                        </div>
                    </div>

                    {currentTrack.mood && (
                        <div className="mt-4 p-3 bg-[var(--card)] rounded-lg">
                            <p className="text-sm text-[var(--muted)] italic">
                                {currentTrack.mood}
                            </p>
                        </div>
                    )}
                </motion.div>

                {/* Favorite Playlists */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="space-y-6"
                >
                    <h3 className="font-serif text-xl text-[var(--foreground)] text-center flex items-center justify-center space-x-2">
                        <Heart className="w-5 h-5 text-[var(--accent)]" />
                        <span>Favorite Playlists</span>
                    </h3>

                    <div className="grid md:grid-cols-3 gap-4">
                        {favoritePlaylists.map((playlist, index) => (
                            <motion.div
                                key={index}
                                {...fadeInUp}
                                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                                className="p-4 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors duration-300"
                            >
                                <div className="text-center space-y-3">
                                    <div className="text-3xl">{playlist.vibe}</div>
                                    <div>
                                        <h4 className="font-semibold text-[var(--foreground)]">{playlist.name}</h4>
                                        <p className="text-sm text-[var(--muted)] mt-1">{playlist.description}</p>
                                    </div>
                                    <div className="flex justify-between items-center text-xs text-[var(--muted)]">
                                        <span>{playlist.tracks} tracks</span>
                                        <span className="bg-[var(--accent)]/10 text-[var(--accent)] px-2 py-1 rounded">
                                            {playlist.mood}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default MusicSection;
