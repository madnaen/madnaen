'use client'

import { useState } from 'react'
import useSWR from 'swr'
import { Plus, Edit3, Trash2, Star, Book, Music, Film, Gamepad2, Monitor } from 'lucide-react'

interface Recommendation {
  id: string
  title: string
  category: 'book' | 'music' | 'movie' | 'game' | 'software'
  description?: string
  rating: number
  link?: string
  imageUrl?: string
  featured: boolean
  createdAt: string
}

const fetcher = (url: string) => {
  const token = localStorage.getItem('adminToken')
  return fetch(url, {
    headers: { 'Authorization': `Bearer ${token}` }
  }).then(res => res.json())
}

const categoryIcons = {
  book: Book,
  music: Music,
  movie: Film,
  game: Gamepad2,
  software: Monitor
}

const categoryColors = {
  book: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  music: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  movie: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  game: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  software: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
}

export default function RecommendationsManager() {
  const { data: response, error, mutate } = useSWR('/api/admin/recommendations', fetcher)
  const recommendations: Recommendation[] = response?.data || []

  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<{
    title: string
    category: 'book' | 'music' | 'movie' | 'game' | 'software'
    description: string
    rating: number
    link: string
    imageUrl: string
  }>({
    title: '',
    category: 'book',
    description: '',
    rating: 5,
    link: '',
    imageUrl: ''
  })

  const filteredRecommendations = selectedCategory === 'all'
    ? recommendations
    : recommendations.filter(rec => rec.category === selectedCategory)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const token = localStorage.getItem('adminToken')
    const url = editingId ? `/api/admin/recommendations/${editingId}` : '/api/admin/recommendations'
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
          title: '',
          category: 'book',
          description: '',
          rating: 5,
          link: '',
          imageUrl: ''
        })
      }
    } catch (error) {
      console.error('Error saving recommendation:', error)
    }
  }

  const handleEdit = (recommendation: Recommendation) => {
    setFormData({
      title: recommendation.title,
      category: recommendation.category,
      description: recommendation.description || '',
      rating: recommendation.rating,
      link: recommendation.link || '',
      imageUrl: recommendation.imageUrl || ''
    })
    setEditingId(recommendation.id)
    setIsFormOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this recommendation?')) return

    const token = localStorage.getItem('adminToken')
    try {
      const response = await fetch(`/api/admin/recommendations/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      })

      if (response.ok) {
        mutate()
      }
    } catch (error) {
      console.error('Error deleting recommendation:', error)
    }
  }

  const handleToggleFeatured = async (id: string) => {
    const token = localStorage.getItem('adminToken')
    try {
      const response = await fetch(`/api/admin/recommendations/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ action: 'toggle-featured' })
      })

      if (response.ok) {
        mutate()
      }
    } catch (error) {
      console.error('Error toggling featured status:', error)
    }
  }

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating
            ? 'text-yellow-400 fill-current'
            : 'text-gray-300 dark:text-gray-600'
          }`}
      />
    ))
  }

  const categoryStats = {
    all: recommendations.length,
    book: recommendations.filter(r => r.category === 'book').length,
    music: recommendations.filter(r => r.category === 'music').length,
    movie: recommendations.filter(r => r.category === 'movie').length,
    game: recommendations.filter(r => r.category === 'game').length,
    software: recommendations.filter(r => r.category === 'software').length
  }

  if (error) return <div>Failed to load recommendations</div>
  if (!response) return <div>Loading...</div>

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Recommendations
        </h2>
        <button
          onClick={() => {
            setIsFormOpen(true)
            setEditingId(null)
            setFormData({
              title: '',
              category: 'book',
              description: '',
              rating: 5,
              link: '',
              imageUrl: ''
            })
          }}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Recommendation</span>
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        {Object.entries(categoryStats).map(([category, count]) => {
          const Icon = category === 'all' ? Star : categoryIcons[category as keyof typeof categoryIcons]
          const isSelected = selectedCategory === category

          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`p-4 rounded-lg text-center transition-colors ${isSelected
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
            >
              <Icon className="w-6 h-6 mx-auto mb-2" />
              <p className="text-sm font-medium capitalize">{category}</p>
              <p className="text-2xl font-bold">{count}</p>
            </button>
          )
        })}
      </div>

      {/* Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {editingId ? 'Edit Recommendation' : 'Add New Recommendation'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as any }))}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  required
                >
                  <option value="book">Book</option>
                  <option value="music">Music</option>
                  <option value="movie">Movie</option>
                  <option value="game">Game</option>
                  <option value="software">Software</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Rating *
                </label>
                <select
                  value={formData.rating}
                  onChange={(e) => setFormData(prev => ({ ...prev, rating: Number(e.target.value) }))}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  required
                >
                  <option value={5}>5 Stars - Excellent</option>
                  <option value={4}>4 Stars - Very Good</option>
                  <option value={3}>3 Stars - Good</option>
                  <option value={2}>2 Stars - Fair</option>
                  <option value={1}>1 Star - Poor</option>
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
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  URL
                </label>
                <input
                  type="url"
                  value={formData.link}
                  onChange={(e) => setFormData(prev => ({ ...prev, link: e.target.value }))}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="https://..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Image URL
                </label>
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="https://..."
                />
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

      {/* Recommendations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecommendations.map((recommendation) => {
          const Icon = categoryIcons[recommendation.category]
          const categoryColor = categoryColors[recommendation.category]

          return (
            <div key={recommendation.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
              {recommendation.imageUrl && (
                <img
                  src={recommendation.imageUrl}
                  alt={recommendation.title}
                  className="w-full h-48 object-cover"
                />
              )}

              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${categoryColor}`}>
                    <Icon className="w-3 h-3 mr-1" />
                    {recommendation.category}
                  </span>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      {renderStars(recommendation.rating)}
                    </div>
                    {recommendation.featured && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                        <Star className="w-3 h-3 mr-1 fill-current" />
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {recommendation.title}
                </h3>

                {recommendation.description && (
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-3">
                    {recommendation.description}
                  </p>
                )}

                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(recommendation.createdAt).toLocaleDateString()}
                  </div>

                  <div className="flex items-center space-x-2">
                    {recommendation.link && (
                      <a
                        href={recommendation.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm"
                      >
                        View
                      </a>
                    )}
                    <button
                      onClick={() => handleToggleFeatured(recommendation.id)}
                      className={`p-1 rounded ${recommendation.featured
                        ? 'text-yellow-600 hover:text-yellow-700 dark:text-yellow-400'
                        : 'text-gray-400 hover:text-yellow-600 dark:text-gray-500 dark:hover:text-yellow-400'
                        }`}
                      title={recommendation.featured ? 'Remove from featured' : 'Mark as featured'}
                    >
                      <Star className={`w-4 h-4 ${recommendation.featured ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={() => handleEdit(recommendation)}
                      className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
                      title="Edit recommendation"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(recommendation.id)}
                      className="text-gray-600 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400"
                      title="Delete recommendation"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {filteredRecommendations.length === 0 && (
        <div className="text-center py-12">
          <Star className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No recommendations found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {selectedCategory === 'all'
              ? 'Start by adding your first recommendation!'
              : `No recommendations in the ${selectedCategory} category yet.`}
          </p>
        </div>
      )}
    </div>
  )
}
