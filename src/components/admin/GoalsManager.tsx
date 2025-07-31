'use client'

import { useState } from 'react'
import { Target, Plus, Edit, Trash2, Save, X, CheckCircle, Circle, Calendar } from 'lucide-react'
import useSWR, { mutate } from 'swr'

const fetcher = (url: string) => {
  const token = localStorage.getItem('adminToken')
  return fetch(url, {
    headers: { 'Authorization': `Bearer ${token}` }
  }).then(res => res.json())
}

interface Goal {
  id: string
  title: string
  description?: string
  category: string
  completed: boolean
  priority: number
  dueDate?: string
  createdAt: string
  updatedAt: string
}

export default function GoalsManager() {
  const [isCreating, setIsCreating] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [filter, setFilter] = useState('all') // all, completed, pending
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '2025',
    priority: 3,
    dueDate: '',
    completed: false
  })

  const { data, error } = useSWR('/api/admin/goals', fetcher)
  const goals: Goal[] = data?.data || []

  const filteredGoals = goals.filter(goal => {
    if (filter === 'completed') return goal.completed
    if (filter === 'pending') return !goal.completed
    return true
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const token = localStorage.getItem('adminToken')

    try {
      const response = await fetch('/api/admin/goals', {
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
          title: '',
          description: '',
          category: '2025',
          priority: 3,
          dueDate: '',
          completed: false
        })
        mutate('/api/admin/goals')
      }
    } catch (error) {
      console.error('Failed to create goal:', error)
    }
  }

  const handleUpdate = async (id: string) => {
    const token = localStorage.getItem('adminToken')

    try {
      const response = await fetch('/api/admin/goals', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ id, ...formData })
      })

      if (response.ok) {
        setEditingId(null)
        mutate('/api/admin/goals')
      }
    } catch (error) {
      console.error('Failed to update goal:', error)
    }
  }

  const handleToggleComplete = async (id: string, completed: boolean) => {
    const token = localStorage.getItem('adminToken')

    try {
      const response = await fetch('/api/admin/goals', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ id, completed })
      })

      if (response.ok) {
        mutate('/api/admin/goals')
      }
    } catch (error) {
      console.error('Failed to update goal:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this goal?')) return

    const token = localStorage.getItem('adminToken')

    try {
      const response = await fetch(`/api/admin/goals?id=${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      })

      if (response.ok) {
        mutate('/api/admin/goals')
      }
    } catch (error) {
      console.error('Failed to delete goal:', error)
    }
  }

  const startEdit = (goal: Goal) => {
    setEditingId(goal.id)
    setFormData({
      title: goal.title,
      description: goal.description || '',
      category: goal.category,
      priority: goal.priority,
      dueDate: goal.dueDate ? goal.dueDate.split('T')[0] : '',
      completed: goal.completed
    })
  }

  if (error) return <div>Error loading goals</div>

  const completedCount = goals.filter(g => g.completed).length
  const pendingCount = goals.filter(g => !g.completed).length

  const getPriorityColor = (priority: number) => {
    if (priority >= 4) return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
    if (priority === 3) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
    return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
  }

  const getPriorityText = (priority: number) => {
    if (priority === 5) return 'Critical'
    if (priority === 4) return 'High'
    if (priority === 3) return 'Medium'
    if (priority === 2) return 'Low'
    return 'Very Low'
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Goals Management
        </h2>
        <div className="flex space-x-2">
          <div className="flex space-x-2 mr-4">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
            >
              All ({goals.length})
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'pending'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
            >
              Pending ({pendingCount})
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'completed'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
            >
              Completed ({completedCount})
            </button>
          </div>
          <button
            onClick={() => setIsCreating(true)}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Goal</span>
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="bg-blue-500 rounded-lg p-3">
              <Target className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total Goals
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {goals.length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="bg-green-500 rounded-lg p-3">
              <CheckCircle className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Completed
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {completedCount}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="bg-yellow-500 rounded-lg p-3">
              <Circle className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Progress Rate
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {goals.length > 0 ? Math.round((completedCount / goals.length) * 100) : 0}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Create Form */}
      {isCreating && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Create New Goal
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="2025">2025</option>
                  <option value="personal">Personal</option>
                  <option value="professional">Professional</option>
                  <option value="learning">Learning</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Priority (1-5)
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) })}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value={1}>1 - Very Low</option>
                  <option value={2}>2 - Low</option>
                  <option value={3}>3 - Medium</option>
                  <option value={4}>4 - High</option>
                  <option value={5}>5 - Critical</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Due Date (Optional)
                </label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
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

      {/* Goals List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            {filter === 'all' ? 'All Goals' :
              filter === 'pending' ? 'Pending Goals' : 'Completed Goals'} ({filteredGoals.length})
          </h3>

          <div className="space-y-4">
            {filteredGoals.map((goal) => (
              <div key={goal.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                {editingId === goal.id ? (
                  <form onSubmit={(e) => { e.preventDefault(); handleUpdate(goal.id); }} className="space-y-4">
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={2}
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
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <button
                            onClick={() => handleToggleComplete(goal.id, !goal.completed)}
                            className={`p-1 rounded-full transition-colors ${goal.completed
                                ? 'text-green-600 hover:bg-green-100 dark:hover:bg-green-900'
                                : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                              }`}
                          >
                            {goal.completed ? <CheckCircle className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                          </button>
                          <h4 className={`font-medium ${goal.completed
                              ? 'text-gray-500 dark:text-gray-400 line-through'
                              : 'text-gray-900 dark:text-white'
                            }`}>
                            {goal.title}
                          </h4>
                        </div>

                        {goal.description && (
                          <p className={`text-sm mb-2 ${goal.completed
                              ? 'text-gray-400 dark:text-gray-500'
                              : 'text-gray-700 dark:text-gray-300'
                            }`}>
                            {goal.description}
                          </p>
                        )}

                        <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                          <span className={`px-2 py-1 rounded-full ${goal.category === '2025' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' :
                              goal.category === 'personal' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
                                goal.category === 'professional' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300' :
                                  'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                            }`}>
                            {goal.category}
                          </span>

                          <span className={`px-2 py-1 rounded-full ${getPriorityColor(goal.priority)}`}>
                            {getPriorityText(goal.priority)}
                          </span>

                          {goal.dueDate && (
                            <span className="flex items-center space-x-1">
                              <Calendar className="w-3 h-3" />
                              <span>Due: {new Date(goal.dueDate).toLocaleDateString()}</span>
                            </span>
                          )}

                          <span>
                            Created: {new Date(goal.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex space-x-2 ml-4">
                        <button
                          onClick={() => startEdit(goal)}
                          className="p-1 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900 rounded"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(goal.id)}
                          className="p-1 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}

            {filteredGoals.length === 0 && (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                {filter === 'completed' ? 'No completed goals yet' :
                  filter === 'pending' ? 'No pending goals' : 'No goals found'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
