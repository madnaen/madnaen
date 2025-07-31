'use client'

import { useState } from 'react'
import useSWR from 'swr'
import { Plus, Edit3, Trash2, Heart, Zap, Activity, Tag } from 'lucide-react'

interface Interest {
  id: string
  name: string
  category: string
  level: 'beginner' | 'intermediate' | 'advanced'
  description?: string
  active: boolean
  createdAt: string
}

const fetcher = (url: string) => {
  const token = localStorage.getItem('adminToken')
  return fetch(url, {
    headers: { 'Authorization': `Bearer ${token}` }
  }).then(res => res.json())
}

const levelColors = {
  beginner: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  advanced: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
}

const levelIcons = {
  beginner: '🌱',
  intermediate: '🌿',
  advanced: '🌳'
}

export default function InterestsManager() {
  const { data: response, error, mutate } = useSWR('/api/admin/interests', fetcher)
  const interests: Interest[] = response?.data || []

  const [selectedLevel, setSelectedLevel] = useState<string>('all')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<{
    name: string
    category: string
    level: 'beginner' | 'intermediate' | 'advanced'
    description: string
    active: boolean
  }>({
    name: '',
    category: '',
    level: 'beginner',
    description: '',
    active: true
  })

  const filteredInterests = interests.filter(interest => {
    const levelMatch = selectedLevel === 'all' || interest.level === selectedLevel
    const statusMatch = selectedStatus === 'all' ||
      (selectedStatus === 'active' && interest.active) ||
      (selectedStatus === 'inactive' && !interest.active)
    return levelMatch && statusMatch
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const token = localStorage.getItem('adminToken')
    const url = editingId ? `/api/admin/interests/${editingId}` : '/api/admin/interests'
    const method = editingId ? 'PUT' : 'POST'

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        mutate()
        setIsFormOpen(false)
        setEditingId(null)
        setFormData({
          name: '',
          category: '',
          level: 'beginner',
          description: '',
          active: true
        })
      }
    } catch (error) {
      console.error('Error saving interest:', error)
    }
  }

  const handleEdit = (interest: Interest) => {
    setFormData({
      name: interest.name,
      category: interest.category,
      level: interest.level,
      description: interest.description || '',
      active: interest.active
    })
    setEditingId(interest.id)
    setIsFormOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this interest?')) return

    const token = localStorage.getItem('adminToken')
    try {
      const response = await fetch(`/api/admin/interests/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      })

      if (response.ok) {
        mutate()
      }
    } catch (error) {
      console.error('Error deleting interest:', error)
    }
  }

  const handleToggleActive = async (id: string) => {
    const token = localStorage.getItem('adminToken')
    try {
      const response = await fetch(`/api/admin/interests/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ action: 'toggle-active' })
      })

      if (response.ok) {
        mutate()
      }
    } catch (error) {
      console.error('Error toggling active status:', error)
    }
  }

  const stats = {
    total: interests.length,
    active: interests.filter(i => i.active).length,
    inactive: interests.filter(i => !i.active).length,
    beginner: interests.filter(i => i.level === 'beginner').length,
    intermediate: interests.filter(i => i.level === 'intermediate').length,
    advanced: interests.filter(i => i.level === 'advanced').length
  }

  const categories = [...new Set(interests.map(i => i.category))].sort()

  if (error) return <div>Failed to load interests</div>
  if (!response) return <div>Loading...</div>

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Interests & Skills
        </h2>
        <button
          onClick={() => {
            setIsFormOpen(true)
            setEditingId(null)
            setFormData({
              name: '',
              category: '',
              level: 'beginner',
              description: '',
              active: true
            })
          }}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Interest</span>
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg text-center">
          <Heart className="w-6 h-6 mx-auto mb-2 text-red-500" />
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg text-center">
          <Activity className="w-6 h-6 mx-auto mb-2 text-green-500" />
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.active}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg text-center">
          <Zap className="w-6 h-6 mx-auto mb-2 text-gray-500" />
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Inactive</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.inactive}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg text-center">
          <span className="text-2xl mb-1 block">🌱</span>
          <p className="text-xs font-medium text-gray-600 dark:text-gray-400">Beginner</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white">{stats.beginner}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg text-center">
          <span className="text-2xl mb-1 block">🌿</span>
          <p className="text-xs font-medium text-gray-600 dark:text-gray-400">Intermediate</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white">{stats.intermediate}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg text-center">
          <span className="text-2xl mb-1 block">🌳</span>
          <p className="text-xs font-medium text-gray-600 dark:text-gray-400">Advanced</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white">{stats.advanced}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Filter by Level
          </label>
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Filter by Status
          </label>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {editingId ? 'Edit Interest' : 'Add New Interest'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Category *
                </label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="e.g., Programming, Design, Sports"
                  list="categories"
                  required
                />
                <datalist id="categories">
                  {categories.map(category => (
                    <option key={category} value={category} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Level *
                </label>
                <select
                  value={formData.level}
                  onChange={(e) => setFormData(prev => ({ ...prev, level: e.target.value as any }))}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  required
                >
                  <option value="beginner">🌱 Beginner</option>
                  <option value="intermediate">🌿 Intermediate</option>
                  <option value="advanced">🌳 Advanced</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Brief description of your experience..."
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="active"
                  checked={formData.active}
                  onChange={(e) => setFormData(prev => ({ ...prev, active: e.target.checked }))}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                />
                <label htmlFor="active" className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Currently Active
                </label>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors"
                >
                  {editingId ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsFormOpen(false)
                    setEditingId(null)
                  }}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Interests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredInterests.map((interest) => (
          <div key={interest.id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {interest.name}
                  </h3>
                  {!interest.active && (
                    <span className="text-xs bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 px-2 py-1 rounded">
                      Inactive
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    <Tag className="w-3 h-3 mr-1" />
                    {interest.category}
                  </span>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${levelColors[interest.level]}`}>
                    {levelIcons[interest.level]} {interest.level}
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleToggleActive(interest.id)}
                  className={`p-1 rounded-full transition-colors ${interest.active
                      ? 'text-green-600 hover:bg-green-100 dark:hover:bg-green-900'
                      : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  title={interest.active ? 'Mark as inactive' : 'Mark as active'}
                >
                  <Activity className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleEdit(interest)}
                  className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(interest.id)}
                  className="text-gray-600 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {interest.description && (
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                {interest.description}
              </p>
            )}

            <div className="text-xs text-gray-500 dark:text-gray-400">
              Added {new Date(interest.createdAt).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>

      {filteredInterests.length === 0 && (
        <div className="text-center py-12">
          <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No interests found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {selectedLevel !== 'all' || selectedStatus !== 'all'
              ? 'Try adjusting your filters or add a new interest.'
              : 'Start by adding your first interest or skill!'}
          </p>
        </div>
      )}
    </div>
  )
}
