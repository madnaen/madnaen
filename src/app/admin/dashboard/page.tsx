'use client'

import { useEffect, useState } from 'react'
import FloatingElements from '@/components/FloatingElements'
import CustomCursor from '@/components/CustomCursor'
import { useRouter } from 'next/navigation'
import {
    Users,
    MessageSquare,
    Target,
    Lightbulb,
    Heart,
    BarChart3,
    Settings,
    LogOut,
    Plus,
    Eye,
    Edit,
    Trash2,
    Star,
    Book
} from 'lucide-react'
import useSWR from 'swr'
import ThoughtsManager from '@/components/admin/ThoughtsManager'
import GuestBookManager from '@/components/admin/GuestBookManager'
import GoalsManager from '@/components/admin/GoalsManager'
import RecommendationsManager from '@/components/admin/RecommendationsManager'
import InterestsManager from '@/components/admin/InterestsManager'
import SettingsManager from '@/components/admin/SettingsManager'

const fetcher = (url: string) => {
    const token = localStorage.getItem('adminToken')
    return fetch(url, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    }).then(res => res.json())
}

export default function AdminDashboard() {
    const router = useRouter()
    const [activeTab, setActiveTab] = useState('overview')
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        const token = localStorage.getItem('adminToken')
        if (!token) {
            router.push('/admin')
        } else {
            setIsAuthenticated(true)
        }
    }, [router])

    const { data: guestBookData } = useSWR(
        isAuthenticated ? '/api/admin/guestbook' : null,
        fetcher
    )
    const { data: thoughtsData } = useSWR(
        isAuthenticated ? '/api/admin/thoughts' : null,
        fetcher
    )
    const { data: goalsData } = useSWR(
        isAuthenticated ? '/api/admin/goals' : null,
        fetcher
    )
    const { data: recommendationsData } = useSWR(
        isAuthenticated ? '/api/admin/recommendations' : null,
        fetcher
    )
    const { data: interestsData } = useSWR(
        isAuthenticated ? '/api/admin/interests' : null,
        fetcher
    )

    const handleLogout = () => {
        localStorage.removeItem('adminToken')
        router.push('/admin')
    }

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
            </div>
        )
    }

    const stats = [
        {
            name: 'Guest Book Entries',
            value: guestBookData?.data?.length || 0,
            icon: MessageSquare,
            color: 'bg-blue-500'
        },
        {
            name: 'Thoughts & Quotes',
            value: thoughtsData?.data?.length || 0,
            icon: Lightbulb,
            color: 'bg-yellow-500'
        },
        {
            name: 'Goals',
            value: goalsData?.data?.length || 0,
            icon: Target,
            color: 'bg-green-500'
        },
        {
            name: 'Completed Goals',
            value: goalsData?.data?.filter((g: any) => g.completed).length || 0,
            icon: Heart,
            color: 'bg-purple-500'
        },
        {
            name: 'Recommendations',
            value: recommendationsData?.data?.length || 0,
            icon: Star,
            color: 'bg-orange-500'
        },
        {
            name: 'Active Interests',
            value: interestsData?.data?.filter((i: any) => i.active).length || 0,
            icon: Book,
            color: 'bg-indigo-500'
        }
    ]

    const menuItems = [
        { id: 'overview', name: 'Overview', icon: BarChart3 },
        { id: 'guestbook', name: 'Guest Book', icon: MessageSquare },
        { id: 'thoughts', name: 'Thoughts', icon: Lightbulb },
        { id: 'goals', name: 'Goals', icon: Target },
        { id: 'recommendations', name: 'Recommendations', icon: Star },
        { id: 'interests', name: 'Interests', icon: Book },
        { id: 'settings', name: 'Settings', icon: Settings },
    ]

    const renderOverview = () => (
        <div className="space-y-6">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-foreground mb-2">
                    Dashboard Overview
                </h1>
                <p className="text-muted-foreground">
                    Welcome back! Here's what's happening with your portfolio.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="bg-card rounded-xl shadow-sm border border-border p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center">
                            <div className={`${stat.color} rounded-xl p-3 shadow-sm`}>
                                <stat.icon className="h-6 w-6 text-white" />
                            </div>
                            <div className="ml-4 flex-1 min-w-0">
                                <p className="text-sm font-medium text-muted-foreground truncate">
                                    {stat.name}
                                </p>
                                <p className="text-2xl font-bold text-foreground">
                                    {stat.value}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                {/* Recent Guest Book Entries */}
                <div className="bg-card rounded-xl shadow-sm border border-border">
                    <div className="p-6 border-b border-border">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-foreground">
                                Recent Guest Book Entries
                            </h3>
                            <button
                                onClick={() => setActiveTab('guestbook')}
                                className="text-sm text-primary hover:text-primary/80 font-medium"
                            >
                                View All
                            </button>
                        </div>
                    </div>
                    <div className="p-6">
                        {guestBookData?.data?.slice(0, 5).map((entry: any) => (
                            <div key={entry.id} className="flex items-start justify-between py-3 border-b last:border-b-0 border-border">
                                <div className="flex-1 min-w-0">
                                    <p className="font-medium text-foreground truncate">{entry.name}</p>
                                    <p className="text-sm text-muted-foreground truncate">
                                        {entry.message}
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {new Date(entry.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                                <span className={`ml-3 px-2 py-1 text-xs rounded-full flex-shrink-0 ${entry.approved
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                                    }`}>
                                    {entry.approved ? 'Approved' : 'Pending'}
                                </span>
                            </div>
                        )) || (
                                <p className="text-muted-foreground text-center py-8">
                                    No guest book entries yet
                                </p>
                            )}
                    </div>
                </div>

                {/* Recent Thoughts */}
                <div className="bg-card rounded-xl shadow-sm border border-border">
                    <div className="p-6 border-b border-border">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-foreground">
                                Recent Thoughts
                            </h3>
                            <button
                                onClick={() => setActiveTab('thoughts')}
                                className="text-sm text-primary hover:text-primary/80 font-medium"
                            >
                                View All
                            </button>
                        </div>
                    </div>
                    <div className="p-6">
                        {thoughtsData?.data?.slice(0, 5).map((thought: any) => (
                            <div key={thought.id} className="py-3 border-b last:border-b-0 border-border">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm text-foreground leading-relaxed">
                                            "{thought.content}"
                                        </p>
                                        <div className="flex items-center mt-2 space-x-2">
                                            <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full">
                                                {thought.category}
                                            </span>
                                            {thought.featured && (
                                                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                                                    Featured
                                                </span>
                                            )}
                                            <span className="text-xs text-muted-foreground">
                                                {new Date(thought.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )) || (
                                <p className="text-muted-foreground text-center py-8">
                                    No thoughts added yet
                                </p>
                            )}
                    </div>
                </div>
            </div>
        </div>
    )

    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return renderOverview()
            case 'thoughts':
                return <ThoughtsManager />
            case 'guestbook':
                return <GuestBookManager />
            case 'goals':
                return <GoalsManager />
            case 'recommendations':
                return <RecommendationsManager />
            case 'interests':
                return <InterestsManager />
            case 'settings':
                return <SettingsManager />
            default:
                return renderOverview()
        }
    }

    return (
        <div className="min-h-screen bg-black relative overflow-hidden">
            {/* Background floating elements */}
            <FloatingElements />

            {/* Custom cursor (desktop only) */}
            <div className="hidden md:block">
                <CustomCursor />
            </div>

            {/* Main layout */}
            <div className="flex min-h-screen w-full">
                {/* Mobile menu button */}
                {!mobileMenuOpen && (
                    <div className="lg:hidden fixed top-4 left-4 z-50">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow-lg"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                )}

                {/* Sidebar */}
                <div className={`${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:relative z-40 w-64 bg-card dark:bg-card shadow-xl border-r border-border flex-shrink-0 min-h-screen h-screen transition-transform duration-300 ease-in-out flex flex-col justify-between overflow-hidden rounded-r-2xl`}>
                    <div>
                        <div className="p-6">
                            <h1 className="text-2xl font-bold text-foreground">
                                Admin Dashboard
                            </h1>
                        </div>
                        <nav className="mt-6 px-3 overflow-y-auto max-h-[calc(100vh-200px)] pr-1">
                            {menuItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        setActiveTab(item.id)
                                        setMobileMenuOpen(false)
                                    }}
                                    className={`w-full flex items-center px-3 py-3 text-left text-base font-medium rounded-xl transition-all mb-1 ${activeTab === item.id
                                        ? 'bg-primary/10 text-primary shadow-sm'
                                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                        }`}
                                >
                                    <item.icon className="mr-3 h-5 w-5" />
                                    {item.name}
                                </button>
                            ))}
                        </nav>
                    </div>
                    <div className="p-6">
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center px-4 py-2 text-base font-medium text-muted-foreground hover:bg-muted hover:text-foreground rounded-xl transition-all shadow-sm"
                        >
                            <LogOut className="mr-3 h-5 w-5" />
                            Logout
                        </button>
                    </div>
                </div>

                {/* Overlay for mobile */}
                {mobileMenuOpen && (
                    <div
                        className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
                        onClick={() => setMobileMenuOpen(false)}
                    />
                )}

                {/* Main Content */}
                <div className="flex-1 h-screen overflow-auto lg:ml-0">
                    <div className="p-4 lg:p-8 pt-20">
                        <div className="max-w-7xl mx-auto space-y-0">
                            {renderContent()}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
