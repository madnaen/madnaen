'use client';

import { motion } from 'framer-motion';
import { Heart, Coffee, Music, Book, Camera, Code, Palette, Mountain } from 'lucide-react';

const InterestsSection = () => {
    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 }
    };

    const interests = [
        {
            icon: Book,
            title: "Membaca",
            description: "Suka tenggelam dalam dunia buku, terutama novel psikologi dan self-development",
            color: "text-emerald-500"
        },
        {
            icon: Music,
            title: "Musik",
            description: "Playlist campuran dari indie folk sampai lo-fi hip hop untuk menemani hari",
            color: "text-blue-500"
        },
        {
            icon: Coffee,
            title: "Ngopi & Teh",
            description: "Ritual pagi dengan kopi dan sore dengan teh melati favorit",
            color: "text-amber-500"
        },
        {
            icon: Code,
            title: "Coding",
            description: "Membangun sesuatu dari nol, terutama web apps yang aesthetic dan fungsional",
            color: "text-purple-500"
        },
        {
            icon: Camera,
            title: "Fotografi",
            description: "Mengabadikan momen sehari-hari dengan perspektif yang unik",
            color: "text-pink-500"
        },
        {
            icon: Palette,
            title: "Design",
            description: "Bermain dengan warna, typography, dan layout untuk menciptakan visual yang menarik",
            color: "text-indigo-500"
        },
        {
            icon: Mountain,
            title: "Jalan-jalan",
            description: "Menjelajahi tempat baru, dari kafe tersembunyi sampai pemandangan alam",
            color: "text-green-500"
        },
        {
            icon: Heart,
            title: "Me Time",
            description: "Waktu berkualitas dengan diri sendiri untuk refleksi dan recharge energy",
            color: "text-red-500"
        }
    ];

    return (
        <section className="max-w-4xl mx-auto px-6 py-16" data-section="interests">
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
                            Hal yang Membuat Hari-hariku Berwarna
                        </h2>
                    </motion.div>

                    <motion.p
                        {...fadeInUp}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-[var(--muted)] text-lg max-w-2xl mx-auto"
                    >
                        Beberapa kegiatan dan hobi yang selalu berhasil membuat saya excited dan merasa hidup
                    </motion.p>
                </div>

                {/* Interests Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                    {interests.map((interest, index) => (
                        <motion.div
                            key={index}
                            {...fadeInUp}
                            transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                            className="group p-6 rounded-xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)] transition-all duration-300 hover:shadow-lg"
                        >
                            <div className="space-y-4">
                                {/* Icon & Title */}
                                <div className="flex items-center space-x-3">
                                    <div className={`p-2 rounded-lg bg-gradient-to-br from-[var(--accent)]/10 to-[var(--accent)]/20`}>
                                        <interest.icon className={`w-5 h-5 ${interest.color} group-hover:scale-110 transition-transform duration-300`} />
                                    </div>
                                    <h3 className="font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors duration-300">
                                        {interest.title}
                                    </h3>
                                </div>

                                {/* Description */}
                                <p className="text-[var(--muted)] text-sm leading-relaxed">
                                    {interest.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Quote */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="text-center pt-8"
                >
                    <blockquote className="text-[var(--accent)] font-serif italic text-lg">
                        "Kebahagiaan sederhana ada di hal-hal kecil yang kita cintai setiap hari"
                    </blockquote>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default InterestsSection;
