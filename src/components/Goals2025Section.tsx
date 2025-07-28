'use client';

import { motion } from 'framer-motion';
import { Target, CheckCircle, Clock, XCircle } from 'lucide-react';

const Goals2025Section = () => {
    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 }
    };

    const goals2025 = [
        {
            title: "Magang Berdampak",
            status: "berhasil", // "berhasil", "dalam_proses", "gagal"
            description: "Mencari pengalaman magang di perusahaan teknologi untuk mengembangkan skill praktis"
        },
        {
            title: "Menyelesaikan Proyek Portfolio",
            status: "berhasil",
            description: "Membangun dan meluncurkan website portfolio personal yang mencerminkan kepribadian"
        },
        {
            title: "Belajar Framework Baru",
            status: "dalam_proses",
            description: "Menguasai Next.js dan React ecosystem untuk pengembangan web modern"
        },
        {
            title: "Kontribusi Open Source",
            status: "dalam_proses",
            description: "Berkontribusi aktif di proyek open source untuk membangun networking dan skill"
        },
        {
            title: "Mendapat Pekerjaan Full-time",
            status: "gagal",
            description: "Mencari posisi frontend developer di startup atau perusahaan teknologi"
        },
        {
            title: "Membangun Personal Brand",
            status: "berhasil",
            description: "Aktif di LinkedIn dan platform profesional lainnya untuk networking"
        }
    ];

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "berhasil":
                return <CheckCircle className="w-5 h-5 text-green-500" />;
            case "dalam_proses":
                return <Clock className="w-5 h-5 text-yellow-500" />;
            case "gagal":
                return <XCircle className="w-5 h-5 text-red-500" />;
            default:
                return <Clock className="w-5 h-5 text-gray-500" />;
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case "berhasil":
                return "Berhasil";
            case "dalam_proses":
                return "Dalam Proses";
            case "gagal":
                return "Gagal";
            default:
                return "Unknown";
        }
    };

    const getStatusBgColor = (status: string) => {
        switch (status) {
            case "berhasil":
                return "bg-green-500/10 border-green-500/20";
            case "dalam_proses":
                return "bg-yellow-500/10 border-yellow-500/20";
            case "gagal":
                return "bg-red-500/10 border-red-500/20";
            default:
                return "bg-gray-500/10 border-gray-500/20";
        }
    };

    // Count statistics
    const berhasil = goals2025.filter(goal => goal.status === "berhasil").length;
    const dalamProses = goals2025.filter(goal => goal.status === "dalam_proses").length;
    const gagal = goals2025.filter(goal => goal.status === "gagal").length;

    return (
        <section className="max-w-4xl mx-auto px-6 py-16" data-section="goals">
            <motion.div
                {...fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-center space-y-8"
            >
                {/* Header */}
                <div className="space-y-4">
                    <motion.div
                        {...fadeInUp}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="flex items-center justify-center space-x-3"
                    >
                        <Target className="w-8 h-8 text-[var(--accent)]" />
                        <h2 className="font-serif text-3xl md:text-4xl text-[var(--foreground)]">
                            Tujuan 2025
                        </h2>
                    </motion.div>

                    <motion.p
                        {...fadeInUp}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-[var(--muted)] text-lg max-w-2xl mx-auto"
                    >
                        Perjalanan mencapai mimpi, satu langkah dalam satu waktu.
                        Setiap goal adalah pembelajaran, baik berhasil maupun tidak.
                    </motion.p>
                </div>

                {/* Progress Statistics */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex justify-center space-x-8 text-sm"
                >
                    <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-[var(--muted)]">Berhasil: {berhasil}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-yellow-500" />
                        <span className="text-[var(--muted)]">Dalam Proses: {dalamProses}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <XCircle className="w-4 h-4 text-red-500" />
                        <span className="text-[var(--muted)]">Gagal: {gagal}</span>
                    </div>
                </motion.div>

                {/* Goals Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {goals2025.map((goal, index) => (
                        <motion.div
                            key={index}
                            {...fadeInUp}
                            transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                            className={`p-6 rounded-xl border-2 hover:border-[var(--accent)] transition-all duration-300 group ${getStatusBgColor(goal.status)}`}
                        >
                            <div className="space-y-4">
                                {/* Status Badge */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-2">
                                        {getStatusIcon(goal.status)}
                                        <span className="text-sm font-medium text-[var(--muted)]">
                                            {getStatusText(goal.status)}
                                        </span>
                                    </div>
                                </div>

                                {/* Goal Title */}
                                <h3 className="font-semibold text-[var(--foreground)] text-lg group-hover:text-[var(--accent)] transition-colors duration-300">
                                    {goal.title}
                                </h3>

                                {/* Goal Description */}
                                <p className="text-[var(--muted)] text-sm leading-relaxed">
                                    {goal.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Motivational Quote */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="pt-8"
                >
                    <blockquote className="text-[var(--accent)] font-serif italic text-lg">
                        "Setiap kegagalan adalah langkah menuju kesuksesan yang sesungguhnya"
                    </blockquote>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Goals2025Section;
