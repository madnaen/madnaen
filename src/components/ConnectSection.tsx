'use client';

import { motion } from 'framer-motion';
import { Instagram, Music, Video, Heart, ExternalLink } from 'lucide-react';

const ConnectSection = () => {
    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 }
    };

    const socialLinks = [
        {
            platform: "Instagram",
            handle: "@madnaen",
            description: "Daily life, thoughts, and aesthetic moments",
            icon: Instagram,
            color: "text-pink-500",
            bgColor: "bg-pink-500/10",
            href: "https://instagram.com/madnaen"
        },
        {
            platform: "Spotify",
            handle: "My Playlists",
            description: "Follow my music taste and discover new songs",
            icon: Music,
            color: "text-green-500",
            bgColor: "bg-green-500/10",
            href: "https://open.spotify.com/user/madnaen"
        },
        {
            platform: "TikTok",
            handle: "@madnaen",
            description: "Short videos, thoughts, and creative content",
            icon: Video,
            color: "text-red-500",
            bgColor: "bg-red-500/10",
            href: "https://tiktok.com/@madnaen"
        }
    ];

    return (
        <section className="max-w-4xl mx-auto px-6 py-16" data-section="connect">
            <motion.div {...fadeInUp} className="space-y-12">
                {/* Header */}
                <div className="text-center space-y-4">
                    <motion.div
                        {...fadeInUp}
                        transition={{ duration: 0.8 }}
                        className="flex items-center justify-center space-x-3"
                    >
                        <Heart className="w-8 h-8 text-[var(--accent)]" />
                        <h2 className="font-serif text-3xl md:text-4xl text-[var(--foreground)]">
                            Mari Terhubung & Berbagi Cerita
                        </h2>
                    </motion.div>

                    <motion.p
                        {...fadeInUp}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-[var(--muted)] text-lg max-w-2xl mx-auto"
                    >
                        Selalu excited untuk ketemu orang baru, dengar perspektif berbeda, dan membangun koneksi yang bermakna.
                    </motion.p>
                </div>

                {/* Social Links */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="space-y-6"
                >
                    <h3 className="font-serif text-xl text-[var(--foreground)] text-center">Find Me Around The Web</h3>

                    <div className="grid md:grid-cols-3 gap-6">
                        {socialLinks.map((link, index) => (
                            <motion.a
                                key={index}
                                {...fadeInUp}
                                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-6 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-all duration-300 group block text-center"
                            >
                                <div className="space-y-4">
                                    <div className="flex justify-center">
                                        <div className={`p-3 rounded-lg ${link.bgColor}`}>
                                            <link.icon className={`w-6 h-6 ${link.color}`} />
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex items-center justify-center space-x-2 mb-2">
                                            <h4 className="font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                                                {link.platform}
                                            </h4>
                                            <ExternalLink className="w-3 h-3 text-[var(--muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition-all" />
                                        </div>
                                        <p className="text-sm text-[var(--accent)] mb-2">{link.handle}</p>
                                        <p className="text-xs text-[var(--muted)]">{link.description}</p>
                                    </div>
                                </div>
                            </motion.a>
                        ))}
                    </div>
                </motion.div>

                {/* Call to Action */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-center space-y-4 pt-6"
                >
                    <div className="p-6 rounded-xl bg-gradient-to-r from-[var(--accent)]/10 to-[var(--accent)]/5 border border-[var(--accent)]/20">
                        <h4 className="font-serif text-lg text-[var(--foreground)] mb-2">
                            &ldquo;Let&apos;s connect and share stories!&rdquo;
                        </h4>
                        <p className="text-[var(--muted)] mb-4">
                            Follow me di platform favorit kamu atau drop a DM kalau ada yang ingin diobrolkan.
                            Always up for good conversations! ✨
                        </p>
                        <motion.a
                            href="https://instagram.com/madnaen"
                            className="inline-flex items-center space-x-2 px-6 py-3 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-muted)] transition-colors duration-300 group"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Instagram className="w-4 h-4" />
                            <span>Say hi on Instagram</span>
                            <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </motion.a>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default ConnectSection;
