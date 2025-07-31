'use client'

import { useState } from 'react'
import { Lightbulb, Plus, Edit, Trash2, Save, X } from 'lucide-react'
import useSWR, { mutate } from 'swr'

const fetcher = (url: string) => {
    const token = localStorage.getItem('adminToken')
    return fetch(url, {
        headers: { 'Authorization': `Bearer ${token}` }
    }).then(res => res.json())
}

interface Thought {
    id: string
    content: string
    category: string
    author?: string
    featured: boolean
    active: boolean
    createdAt: string
    updatedAt: string
}

export default function ThoughtsManager() {
    const [isCreating, setIsCreating] = useState(false)
    const [editingId, setEditingId] = useState<string | null>(null)
    const [formData, setFormData] = useState({
        content: '',
        category: 'general',
        author: '',
        featured: false,
        active: true
    })

    const { data, error } = useSWR('/api/admin/thoughts', fetcher)
    const thoughts: Thought[] = data?.data || []

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const token = localStorage.getItem('adminToken')

        try {
            const response = await fetch('/api/admin/thoughts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            })

            if (response.ok) {
                setIsCreating(false)
                setFormData({
                    content: '',
                    category: 'general',
                    author: '',
                    featured: false,
                    active: true
                })
                mutate('/api/admin/thoughts')
            }
        } catch (error) {
            console.error('Failed to create thought:', error)
        }
    }

    const handleUpdate = async (id: string) => {
        const token = localStorage.getItem('adminToken')

        try {
            const response = await fetch('/api/admin/thoughts', {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ id, ...formData })
            })

            if (response.ok) {
                setEditingId(null)
                mutate('/api/admin/thoughts')
            }
        } catch (error) {
            console.error('Failed to update thought:', error)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this thought?')) return

        const token = localStorage.getItem('adminToken')

        try {
            const response = await fetch(`/api/admin/thoughts?id=${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            })

            if (response.ok) {
                mutate('/api/admin/thoughts')
            }
        } catch (error) {
            console.error('Failed to delete thought:', error)
        }
    }

    const startEdit = (thought: Thought) => {
        setEditingId(thought.id)
        setFormData({
            content: thought.content,
            category: thought.category,
            author: thought.author || '',
            featured: thought.featured,
            active: thought.active
        })
    }

    if (error) return <div>Error loading thoughts</div>

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Thoughts Management
                </h2>
                <button
                    onClick={() => setIsCreating(true)}
                    className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    <span>Add Thought</span>
                </button>
            </div>

            {/* Create Form */}
            {isCreating && (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        Create New Thought
                    </h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Content
                            </label>
                            <textarea
                                value={formData.content}
                                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                required
                                rows={3}
                                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Category
                                </label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                >
                                    <option value="general">General</option>
                                    <option value="quote">Quote</option>
                                    <option value="philosophy">Philosophy</option>
                                </select>
                            </div>

                            {formData.category === 'quote' && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Author
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.author}
                                        onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                                        className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="flex items-center space-x-4">
                            <label className="flex items-center">
                                <input
                                    type="checkbox"
                                    checked={formData.featured}
                                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                                    className="mr-2"
                                />
                                <span className="text-sm text-gray-700 dark:text-gray-300">Featured</span>
                            </label>

                            <label className="flex items-center">
                                <input
                                    type="checkbox"
                                    checked={formData.active}
                                    onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                                    className="mr-2"
                                />
                                <span className="text-sm text-gray-700 dark:text-gray-300">Active</span>
                            </label>
                        </div>

                        <div className="flex space-x-3">
                            <button
                                type="submit"
                                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
                            >
                                <Save className="w-4 h-4" />
                                <span>Save</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsCreating(false)}
                                className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors"
                            >
                                <X className="w-4 h-4" />
                                <span>Cancel</span>
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Thoughts List */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
                <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        All Thoughts ({thoughts.length})
                    </h3>

                    <div className="space-y-4">
                        {thoughts.map((thought) => (
                            <div key={thought.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                                {editingId === thought.id ? (
                                    <form onSubmit={(e) => { e.preventDefault(); handleUpdate(thought.id); }} className="space-y-4">
                                        <textarea
                                            value={formData.content}
                                            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                            rows={3}
                                            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                        />
                                        <div className="flex space-x-3">
                                            <button
                                                type="submit"
                                                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
                                            >
                                                <Save className="w-3 h-3" />
                                                <span>Save</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setEditingId(null)}
                                                className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-sm"
                                            >
                                                <X className="w-3 h-3" />
                                                <span>Cancel</span>
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <>
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="flex-1">
                                                <p className="text-gray-900 dark:text-white">{thought.content}</p>
                                                {thought.author && (
                                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                                        — {thought.author}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="flex space-x-2 ml-4">
                                                <button
                                                    onClick={() => startEdit(thought)}
                                                    className="p-1 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900 rounded"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(thought.id)}
                                                    className="p-1 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>

                                        <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                                            <span className={`px-2 py-1 rounded-full ${thought.category === 'general' ? 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300' :
                                                    thought.category === 'quote' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' :
                                                        'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
                                                }`}>
                                                {thought.category}
                                            </span>

                                            {thought.featured && (
                                                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300 rounded-full">
                                                    Featured
                                                </span>
                                            )}

                                            <span className={`px-2 py-1 rounded-full ${thought.active
                                                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                                                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                                                }`}>
                                                {thought.active ? 'Active' : 'Inactive'}
                                            </span>

                                            <span>
                                                Created: {new Date(thought.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
