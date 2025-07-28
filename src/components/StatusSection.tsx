'use client';

import { motion } from 'framer-motion';
import { MapPin, Clock, Wifi, Coffee, Battery, Sun, Moon } from 'lucide-react';
import { useEffect, useState } from 'react';

const StatusSection = () => {
    const [currentTime, setCurrentTime] = useState('');
    const [currentDate, setCurrentDate] = useState('');

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setCurrentTime(now.toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            }));
            setCurrentDate(now.toLocaleDateString('id-ID', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }));
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 }
    };

    const currentStatus = {
        location: "Jakarta, Indonesia",
        timezone: "WIB (UTC+7)",
        availability: "Available for interesting conversations",
        currentMood: "Contemplative & caffeinated",
        weather: "Partly cloudy, 28°C",
        localTime: currentTime,
        localDate: currentDate
    };

    const statusIndicators = [
        {
            icon: Coffee,
            label: "Caffeine Level",
            value: "75%",
            color: "text-amber-500",
            bgColor: "bg-amber-500"
        },
        {
            icon: Battery,
            label: "Energy Level",
            value: "60%",
            color: "text-green-500",
            bgColor: "bg-green-500"
        },
        {
            icon: Wifi,
            label: "Social Battery",
            value: "40%",
            color: "text-blue-500",
            bgColor: "bg-blue-500"
        }
    ];

    const recentActivity = [
        {
            time: "2 hours ago",
            activity: "Finished reading a chapter of Atomic Habits",
            icon: "📖"
        },
        {
            time: "4 hours ago",
            activity: "Had a really good cup of jasmine tea",
            icon: "🍵"
        },
        {
            time: "6 hours ago",
            activity: "Pushed some code to GitHub",
            icon: "💻"
        },
        {
            time: "Yesterday",
            activity: "Discovered a new indie coffee shop",
            icon: "☕"
        }
    ];

    const getTimeIcon = () => {
        const hour = new Date().getHours();
        return hour >= 6 && hour < 18 ? Sun : Moon;
    };

    const TimeIcon = getTimeIcon();

    return (
        <section className="max-w-4xl mx-auto px-6 py-16" data-section="status">
            <motion.div {...fadeInUp} className="space-y-12">
                {/* Header */}
                <div className="text-center space-y-4">
                    <motion.h2
                        {...fadeInUp}
                        transition={{ duration: 0.8 }}
                        className="font-serif text-2xl md:text-3xl text-[var(--foreground)]"
                    >
                        Right Now, In This Moment
                    </motion.h2>

                    <motion.p
                        {...fadeInUp}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-[var(--muted)] text-lg max-w-2xl mx-auto"
                    >
                        Real-time glimpse into my current state and whereabouts
                    </motion.p>
                </div>

                {/* Live Status Card */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="bg-gradient-to-r from-[var(--accent)]/10 to-[var(--accent)]/5 p-6 rounded-xl border border-[var(--accent)]/20"
                >
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Location & Time */}
                        <div className="space-y-4">
                            <div className="flex items-center space-x-3">
                                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                <span className="text-sm text-[var(--muted)] font-medium">LIVE STATUS</span>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center space-x-3">
                                    <MapPin className="w-5 h-5 text-[var(--accent)]" />
                                    <div>
                                        <p className="font-medium text-[var(--foreground)]">{currentStatus.location}</p>
                                        <p className="text-sm text-[var(--muted)]">{currentStatus.timezone}</p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-3">
                                    <TimeIcon className="w-5 h-5 text-[var(--accent)]" />
                                    <div>
                                        <p className="font-medium text-[var(--foreground)]">{currentStatus.localTime}</p>
                                        <p className="text-sm text-[var(--muted)]">{currentStatus.localDate}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Current Mood & Availability */}
                        <div className="space-y-4">
                            <div>
                                <h4 className="font-semibold text-[var(--foreground)] mb-2">Current Vibe</h4>
                                <p className="text-[var(--muted)]">{currentStatus.currentMood}</p>
                            </div>

                            <div>
                                <h4 className="font-semibold text-[var(--foreground)] mb-2">Availability</h4>
                                <p className="text-[var(--accent)]">{currentStatus.availability}</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Status Indicators */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="space-y-6"
                >
                    <h3 className="font-serif text-xl text-[var(--foreground)] text-center">Current Levels</h3>

                    <div className="grid md:grid-cols-3 gap-6">
                        {statusIndicators.map((indicator, index) => (
                            <motion.div
                                key={index}
                                {...fadeInUp}
                                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                                className="p-4 rounded-lg bg-[var(--card)] border border-[var(--border)] text-center"
                            >
                                <div className="flex flex-col items-center space-y-3">
                                    <indicator.icon className={`w-6 h-6 ${indicator.color}`} />
                                    <div>
                                        <p className="font-medium text-[var(--foreground)]">{indicator.label}</p>
                                        <p className={`text-lg font-bold ${indicator.color}`}>{indicator.value}</p>
                                    </div>

                                    {/* Progress bar */}
                                    <div className="w-full bg-[var(--border)] rounded-full h-2">
                                        <motion.div
                                            className={`${indicator.bgColor} h-2 rounded-full`}
                                            initial={{ width: "0%" }}
                                            animate={{ width: indicator.value }}
                                            transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                                        ></motion.div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Recent Activity */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="space-y-6"
                >
                    <div className="flex items-center space-x-3">
                        <Clock className="w-6 h-6 text-[var(--accent)]" />
                        <h3 className="font-serif text-xl text-[var(--foreground)]">Recent Activity</h3>
                    </div>

                    <div className="space-y-3">
                        {recentActivity.map((activity, index) => (
                            <motion.div
                                key={index}
                                {...fadeInUp}
                                transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                                className="flex items-center space-x-4 p-3 rounded-lg bg-[var(--card)] border border-[var(--border)]"
                            >
                                <span className="text-xl">{activity.icon}</span>
                                <div className="flex-1">
                                    <p className="text-[var(--foreground)]">{activity.activity}</p>
                                    <p className="text-sm text-[var(--muted)]">{activity.time}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Philosophy */}
                <motion.div
                    {...fadeInUp}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="text-center pt-6"
                >
                    <blockquote className="text-[var(--accent)] font-serif italic text-lg">
                        "Present moment awareness is the key to a meaningful life"
                    </blockquote>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default StatusSection;
