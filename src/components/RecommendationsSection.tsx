'use client';

import { motion } from 'framer-motion';
import { Book, Film, Headphones } from 'lucide-react';

const RecommendationsSection = () => {
    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 }
    };

    const recommendations = [
        {
            icon: Book,
            title: "Lagi Baca",
            item: "\"Klara and the Sun\" - Kazuo Ishiguro",
            description: "Buku ini membuatku percaya lagi pada keajaiban perspektif yang berbeda."
        },
        {
            icon: Film,
            title: "Lagi Nonton",
            item: "\"Sore: Istri Dari Masa Depan\" (2025)",
            description: "Film ini mengajarkan bagaimana orang dapat mengubah kebiasaannya hanya jika mereka mau."
        },
        {
            icon: Headphones,
            title: "Lagi Dengar",
            item: "\"Conan Gray - Superache\"",
            description: "Album ini mengubah cara saya melihat heartbreak jadi sesuatu yang indah."
        }
    ];

    return (
        <section className="max-w-4xl mx-auto px-6 py-16" data-section="recommendations">
            <motion.div {...fadeInUp} className="space-y-12">
                <h2 className="font-serif text-2xl md:text-3xl text-[var(--foreground)]">
                    Rekomendasi Dariku
                </h2>

                <div className="space-y-8">
                    {recommendations.map((rec, index) => (
                        <motion.div
                            key={rec.title}
                            {...fadeInUp}
                            transition={{ duration: 0.8, delay: 0.2 * (index + 1) }}
                            className="flex flex-col md:flex-row md:items-start space-y-4 md:space-y-0 md:space-x-6"
                        >
                            <div className="flex items-center space-x-3 md:w-48 flex-shrink-0">
                                <rec.icon className="w-5 h-5 text-[var(--accent)]" />
                                <h3 className="text-lg font-serif text-[var(--foreground)]">
                                    {rec.title}
                                </h3>
                            </div>

                            <div className="space-y-2 flex-1">
                                <div className="text-[var(--foreground)] font-medium">
                                    {rec.item}
                                </div>
                                <div className="text-[var(--muted)] italic">
                                    {rec.description}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="text-center pt-8"
                >
                    <p className="text-sm text-[var(--accent-muted)] italic">
                        Hal-hal yang membuat hidupku lebih berwarna akhir-akhir ini
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default RecommendationsSection;
