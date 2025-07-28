'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface EntranceSectionProps {
    onEnter: () => void;
}

const EntranceSection = ({ onEnter }: EntranceSectionProps) => {
    return (
        <motion.section
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="fixed inset-0 bg-background flex flex-col items-center justify-center z-50 cursor-pointer"
            onClick={onEnter}
        >
            <div className="text-center space-y-8 px-6 max-w-2xl">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-relaxed"
                >
                    Halo guys-!
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="text-lg md:text-xl text-muted font-light"
                >
                    Selamat datang di sini!
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.5 }}
                    className="text-sm text-accent-muted italic"
                >
                    Ketuk di mana saja untuk masuk
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 2, repeat: Infinity, repeatType: "reverse" }}
                className="absolute bottom-10"
            >
                <ChevronDown className="w-6 h-6 text-accent" />
            </motion.div>
        </motion.section>
    );
};

export default EntranceSection;
