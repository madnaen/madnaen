'use client';

import { motion } from 'framer-motion';
import { Book, Film, Headphones, Star, ExternalLink } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Recommendation {
    id: string;
    title: string;
    category: string;
    description?: string;
    rating: number;
    link?: string;
    imageUrl?: string;
    featured?: boolean;
}

const RecommendationsSection = () => {
    const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRecommendations = async () => {
            try {
                const response = await fetch('/api/public/recommendations');
                if (response.ok) {
                    const data = await response.json();
                    setRecommendations(data.data || []);
                }
            } catch (error) {
                console.error('Error fetching recommendations:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchRecommendations();
    }, []);

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 }
    };

    const getCategoryIcon = (category: string) => {
        switch (category.toLowerCase()) {
            case 'book': return Book;
            case 'movie': return Film;
            case 'music': return Headphones;
            default: return Star;
        }
    };

    const getCategoryColor = (category: string) => {
        switch (category.toLowerCase()) {
            case 'book': return 'text-green-600 dark:text-green-400';
            case 'movie': return 'text-red-600 dark:text-red-400';
            case 'music': return 'text-purple-600 dark:text-purple-400';
            case 'game': return 'text-blue-600 dark:text-blue-400';
            case 'software': return 'text-gray-600 dark:text-gray-400';
            default: return 'text-[var(--accent)]';
        }
    };

    const renderStars = (rating: number) => {
        return [...Array(5)].map((_, i) => (
            <Star
                key={i}
                className={`w-4 h-4 ${i < rating
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300 dark:text-gray-600'
                    }`}
            />
        ));
    };

    if (loading) {
        return (
            <section className="max-w-4xl mx-auto px-6 py-16" data-section="recommendations">
                <div className="space-y-8">
                    <h2 className="font-serif text-2xl md:text-3xl text-[var(--foreground)]">
                        Rekomendasi Dariku
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="animate-pulse">
                                <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-lg mb-4"></div>
                                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    if (recommendations.length === 0) {
        return (
            <section className="max-w-4xl mx-auto px-6 py-16" data-section="recommendations">
                <motion.div {...fadeInUp} className="space-y-12">
                    <h2 className="font-serif text-2xl md:text-3xl text-[var(--foreground)]">
                        Rekomendasi Dariku
                    </h2>
                    <p className="text-[var(--muted)] text-center py-12">
                        Belum ada rekomendasi yang tersedia saat ini.
                    </p>
                </motion.div>
            </section>
        );
    }

    return (
        <section className="max-w-6xl mx-auto px-6 py-16" data-section="recommendations">
            <motion.div {...fadeInUp} className="space-y-12">
                <h2 className="font-serif text-2xl md:text-3xl text-[var(--foreground)]">
                    Rekomendasi Dariku
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recommendations.map((rec, index) => {
                        const IconComponent = getCategoryIcon(rec.category);
                        const categoryColor = getCategoryColor(rec.category);

                        return (
                            <motion.div
                                key={rec.id}
                                {...fadeInUp}
                                transition={{ duration: 0.8, delay: 0.1 * (index + 1) }}
                                className="group bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
                            >
                                {rec.imageUrl && (
                                    <div className="aspect-video overflow-hidden">
                                        <img
                                            src={rec.imageUrl}
                                            alt={rec.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>
                                )}

                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center space-x-2">
                                            <IconComponent className={`w-5 h-5 ${categoryColor}`} />
                                            <span className={`text-sm font-medium capitalize ${categoryColor}`}>
                                                {rec.category}
                                            </span>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            {renderStars(rec.rating)}
                                        </div>
                                    </div>

                                    <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2 group-hover:text-[var(--accent)] transition-colors">
                                        {rec.title}
                                    </h3>

                                    {rec.description && (
                                        <p className="text-[var(--muted)] text-sm mb-4 line-clamp-3">
                                            {rec.description}
                                        </p>
                                    )}

                                    {rec.link && (
                                        <a
                                            href={rec.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center space-x-2 text-[var(--accent)] hover:text-[var(--accent-dark)] transition-colors text-sm font-medium"
                                        >
                                            <span>Lihat Selengkapnya</span>
                                            <ExternalLink className="w-4 h-4" />
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {recommendations.length > 6 && (
                    <div className="text-center">
                        <button className="px-6 py-3 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-dark)] transition-colors">
                            Lihat Semua Rekomendasi
                        </button>
                    </div>
                )}
            </motion.div>
        </section>
    );
};

export default RecommendationsSection;
