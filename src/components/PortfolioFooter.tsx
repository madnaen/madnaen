'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const PortfolioFooter = () => {
    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 }
    };

    return (
        <footer className="max-w-4xl mx-auto px-6 py-16" data-section="footer">
            <motion.div
                {...fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-center space-y-6"
            >
                <div className="h-px bg-[var(--border)] w-24 mx-auto"></div>

                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="space-y-4"
                >
                    <p className="text-[var(--muted)] text-sm">
                        Kalau penasaran dengan sisi seriusku
                    </p>

                    <a
                        href="https://www.naen.tech/"
                        className="inline-flex items-center space-x-2 text-[var(--accent)] hover:text-[var(--foreground)] transition-colors duration-300 group"
                    >
                        <span className="font-serif text-lg">Ini dunia saya yang lain</span>
                        <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </a>
                </motion.div>

                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="pt-8 text-xs text-[var(--accent-muted)] space-y-2"
                >
                    <p>Dibuat dengan ♡ untuk teman-teman terdekat</p>
                    <p className="italic">© 2025 - Ruang pribadi ini akan terus berkembang</p>
                </motion.div>
            </motion.div>
        </footer>
    );
};

export default PortfolioFooter;
