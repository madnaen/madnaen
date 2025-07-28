'use client';

import { motion } from 'framer-motion';
import { Music, Camera, Headphones } from 'lucide-react';

const WindowSection = () => {
    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 }
    };

    return (
        <section className="max-w-4xl mx-auto px-6 py-16" data-section="window">
            <motion.div {...fadeInUp} className="space-y-12">
                <h2 className="font-serif text-2xl md:text-3xl text-[var(--foreground)]">
                    Jendela ke Dunia saya
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Musik */}
                    <motion.div
                        {...fadeInUp}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-4"
                    >
                        <div className="flex items-center space-x-3">
                            <Music className="w-5 h-5 text-[var(--accent)]" />
                            <h3 className="text-lg font-serif text-[var(--foreground)]">
                                Soundtrack Pikiran Saat Ini
                            </h3>
                        </div>

                        <div className="bg-[var(--border)] rounded-lg p-4 space-y-3">
                            <div className="text-[var(--foreground)] font-medium">
                                "Space Song" - Beach House
                            </div>
                            <div className="text-sm text-[var(--muted)] italic">
                                Lagu ini yang menemaniku begadang semalam.
                            </div>
                            <div className="text-xs text-[var(--accent-muted)]">
                                ♪ Now playing on Spotify
                            </div>
                        </div>
                    </motion.div>

                    {/* Visual */}
                    <motion.div
                        {...fadeInUp}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="space-y-4"
                    >
                        <div className="flex items-center space-x-3">
                            <Camera className="w-5 h-5 text-[var(--accent)]" />
                            <h3 className="text-lg font-serif text-[var(--foreground)]">
                                Potongan Momen
                            </h3>
                        </div>

                        <div className="bg-[var(--border)] rounded-lg p-4 space-y-3">
                            <div className="text-[var(--foreground)]">
                                @madnaen.daily
                            </div>
                            <div className="text-sm text-[var(--muted)] italic">
                                Ini yang terlihat di permukaan, cerita aslinya lebih seru.
                            </div>
                            <div className="text-xs text-[var(--accent-muted)]">
                                → Lihat di Instagram
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Podcast/Audio Section */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="space-y-4"
                >
                    <div className="flex items-center space-x-3">
                        <Headphones className="w-5 h-5 text-[var(--accent)]" />
                        <h3 className="text-lg font-serif text-[var(--foreground)]">
                            Suara yang Mengisi Ruang
                        </h3>
                    </div>

                    <div className="bg-[var(--border)] rounded-lg p-4 space-y-3">
                        <div className="text-[var(--foreground)] font-medium">
                            "Filosofi Kopi" - Podcast
                        </div>
                        <div className="text-sm text-[var(--muted)] italic">
                            Episode tentang mencari makna dalam rutinitas sehari-hari. Bikin mikir.
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default WindowSection;
