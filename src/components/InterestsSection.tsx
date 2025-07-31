'use client';

import { motion } from 'framer-motion';
import { Heart, Coffee, Music, Book, Camera, Code, Palette, Mountain, Star, Tag } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Interest {
    id: string;
    name: string;
    category: string;
    level: string;
    description?: string;
    active: boolean;
}

const InterestsSection = () => {
    const [interests, setInterests] = useState<Interest[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchInterests = async () => {
            try {
                const response = await fetch('/api/public/interests');
                if (response.ok) {
                    const data = await response.json();
                    setInterests(data.data || []);
                }
            } catch (error) {
                console.error('Error fetching interests:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchInterests();
    }, []);

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 }
    };

    const getInterestIcon = (category: string) => {
        switch (category.toLowerCase()) {
            case 'reading':
            case 'book':
            case 'books': return Book;
            case 'music': return Music;
            case 'coffee':
            case 'drink': return Coffee;
            case 'programming':
            case 'coding':
            case 'development': return Code;
            case 'photography':
            case 'photo': return Camera;
            case 'design':
            case 'ui/ux': return Palette;
            case 'travel':
            case 'adventure': return Mountain;
            default: return Heart;
        }
    };

    const getLevelColor = (level: string) => {
        switch (level.toLowerCase()) {
            case 'beginner': return 'text-green-500';
            case 'intermediate': return 'text-yellow-500';
            case 'advanced': return 'text-orange-500';
            case 'expert': return 'text-red-500';
            default: return 'text-gray-500';
        }
    };

    const getLevelEmoji = (level: string) => {
        switch (level.toLowerCase()) {
            case 'beginner': return '🌱';
            case 'intermediate': return '🌿';
            case 'advanced': return '🌳';
            case 'expert': return '🏆';
            default: return '⭐';
        }
    };

    const getRandomColor = (index: number) => {
        const colors = [
            'text-emerald-500',
            'text-blue-500',
            'text-amber-500',
            'text-purple-500',
            'text-pink-500',
            'text-indigo-500',
            'text-rose-500',
            'text-cyan-500'
        ];
        return colors[index % colors.length];
    };

    if (loading) {
        return (
            <section className="max-w-4xl mx-auto px-6 py-16" data-section="interests">
                <div className="space-y-8">
                    <h2 className="font-serif text-2xl md:text-3xl text-[var(--foreground)]">
                        Yang Aku Suka
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="animate-pulse">
                                <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-lg mb-4"></div>
                                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    if (interests.length === 0) {
        return (
            <section className="max-w-4xl mx-auto px-6 py-16" data-section="interests">
                <motion.div {...fadeInUp} className="space-y-12">
                    <h2 className="font-serif text-2xl md:text-3xl text-[var(--foreground)]">
                        Yang Aku Suka
                    </h2>
                    <p className="text-[var(--muted)] text-center py-12">
                        Sedang menyusun daftar minat dan hobi...
                    </p>
                </motion.div>
            </section>
        );
    }

    const activeInterests = interests.filter(interest => interest.active);

    return (
        <section className="max-w-4xl mx-auto px-6 py-16" data-section="interests">
            <motion.div {...fadeInUp} className="space-y-12">
                <h2 className="font-serif text-2xl md:text-3xl text-[var(--foreground)]">
                    Yang Aku Suka
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {activeInterests.map((interest, index) => {
                        const IconComponent = getInterestIcon(interest.category);
                        const levelColor = getLevelColor(interest.level);
                        const levelEmoji = getLevelEmoji(interest.level);
                        const iconColor = getRandomColor(index);

                        return (
                            <motion.div
                                key={interest.id}
                                {...fadeInUp}
                                transition={{ duration: 0.8, delay: 0.1 * (index + 1) }}
                                className="group p-6 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 hover:bg-white/80 dark:hover:bg-gray-800/80 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <IconComponent className={`w-8 h-8 ${iconColor} group-hover:scale-110 transition-transform duration-300`} />
                                    <div className="flex items-center space-x-2">
                                        <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full text-gray-600 dark:text-gray-400">
                                            {interest.category}
                                        </span>
                                        <span className={`text-sm ${levelColor}`} title={`Level: ${interest.level}`}>
                                            {levelEmoji}
                                        </span>
                                    </div>
                                </div>

                                <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2 group-hover:text-[var(--accent)] transition-colors">
                                    {interest.name}
                                </h3>

                                {interest.description && (
                                    <p className="text-[var(--muted)] text-sm leading-relaxed">
                                        {interest.description}
                                    </p>
                                )}
                            </motion.div>
                        );
                    })}
                </div>

                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="text-center pt-6"
                >
                    <p className="text-[var(--muted)] text-sm">
                        Hal-hal yang membuat hari-hariku lebih bermakna dan menyenangkan ✨
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default InterestsSection;