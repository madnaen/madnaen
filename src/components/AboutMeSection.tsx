'use client';

import { motion } from 'framer-motion';

const AboutMeSection = () => {
    const currentMood = "Lagi banyak menghabiskan waktu sendirian akhir-akhir ini, mencoba menyelesaikan tiga buku sekaligus dan menemukan kembali playlist lama. Rasanya campur aduk, tapi menyenangkan.";

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 }
    };

    return (
        <section className="max-w-4xl mx-auto px-6 py-16" data-section="about">
            <motion.div {...fadeInUp} className="space-y-12">
                {/* Header */}
                <div className="text-center space-y-4">
                    <motion.div
                        {...fadeInUp}
                        transition={{ duration: 0.8 }}
                        className="flex items-center justify-center space-x-3"
                    >
                        <span className="text-2xl">👋</span>
                        <h2 className="font-serif text-3xl md:text-4xl text-[var(--foreground)]">
                            Siapa Saya Hari Ini
                        </h2>
                    </motion.div>

                    <motion.p
                        {...fadeInUp}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-[var(--muted)] text-lg max-w-2xl mx-auto"
                    >
                        Current mood, random facts, dan sedikit insight tentang siapa saya saat ini.
                    </motion.p>
                </div>

                <motion.p
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-lg leading-relaxed text-[var(--foreground)] font-light text-center max-w-3xl mx-auto italic"
                >
                    {currentMood}
                </motion.p>

                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="grid md:grid-cols-3 gap-6"
                >
                    <div className="space-y-2">
                        <h3 className="text-sm uppercase tracking-wider text-[var(--accent)] font-medium">
                            Zodiak
                        </h3>
                        <p className="text-[var(--foreground)]">Capricorn ♑</p>
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-sm uppercase tracking-wider text-[var(--accent)] font-medium">
                            MBTI
                        </h3>
                        <p className="text-[var(--foreground)]">INFJ</p>
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-sm uppercase tracking-wider text-[var(--accent)] font-medium">
                            Fun Fact
                        </h3>
                        <p className="text-[var(--foreground)] italic">
                            Kenalin nama saya Zulkarnaen Fullstack Developer Intern di Citiasia
                        </p>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default AboutMeSection;
