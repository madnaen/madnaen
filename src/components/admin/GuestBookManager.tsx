'use client'

import { useState } from 'react'
import { MessageSquare, Check, X, Trash2, Eye, Mail, Globe } from 'lucide-react'
import useSWR, { mutate } from 'swr'

const fetcher = (url: string) => {
  const token = localStorage.getItem('adminToken')
  return fetch(url, {
    headers: { 'Authorization': `Bearer ${token}` }
  }).then(res => res.json())
}

interface GuestBookEntry {
  id: string
  name: string
  message: string
  email?: string
  website?: string
  createdAt: string
  approved: boolean
}

export default function GuestBookManager() {
  const [filter, setFilter] = useState('all') // all, pending, approved

  const { data, error } = useSWR('/api/admin/guestbook', fetcher)
  const entries: GuestBookEntry[] = data?.data || []

  const filteredEntries = entries.filter(entry => {
    if (filter === 'pending') return !entry.approved
    if (filter === 'approved') return entry.approved
    return true
  })

  const handleApprove = async (id: string, approved: boolean) => {
    const token = localStorage.getItem('adminToken')

    try {
      const response = await fetch('/api/admin/guestbook', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ id, approved })
      })

      if (response.ok) {
        mutate('/api/admin/guestbook')
      }
    } catch (error) {
      console.error('Failed to update entry:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this entry?')) return

    const token = localStorage.getItem('adminToken')

    try {
      const response = await fetch(`/api/admin/guestbook?id=${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      })

      if (response.ok) {
        mutate('/api/admin/guestbook')
      }
    } catch (error) {
      console.error('Failed to delete entry:', error)
    }
  }

  if (error) return <div>Error loading guest book entries</div>

  const pendingCount = entries.filter(e => !e.approved).length
  const approvedCount = entries.filter(e => e.approved).length

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Guest Book Management
        </h2>
        <div className="flex space-x-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
          >
            All ({entries.length})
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
            onClick={() => setFilter('approved')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'approved'
                ? 'bg-green-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
          >
            Approved ({approvedCount})
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="bg-blue-500 rounded-lg p-3">
              <MessageSquare className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total Entries
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {entries.length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="bg-yellow-500 rounded-lg p-3">
              <Eye className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Pending Review
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {pendingCount}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="bg-green-500 rounded-lg p-3">
              <Check className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Approved
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {approvedCount}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Entries List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            {filter === 'all' ? 'All Entries' :
              filter === 'pending' ? 'Pending Entries' : 'Approved Entries'}
          </h3>

          <div className="space-y-4">
            {filteredEntries.length > 0 ? (
              filteredEntries.map((entry) => (
                <div key={entry.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {entry.name}
                        </h4>
                        {entry.email && (
                          <a
                            href={`mailto:${entry.email}`}
                            className="text-blue-600 dark:text-blue-400 hover:underline"
                          >
                            <Mail className="w-4 h-4" />
                          </a>
                        )}
                        {entry.website && (
                          <a
                            href={entry.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 dark:text-blue-400 hover:underline"
                          >
                            <Globe className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 mb-2">
                        "{entry.message}"
                      </p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                        <span>
                          {new Date(entry.createdAt).toLocaleString()}
                        </span>
                        <span className={`px-2 py-1 rounded-full ${entry.approved
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
                          }`}>
                          {entry.approved ? 'Approved' : 'Pending'}
                        </span>
                      </div>
                    </div>

                    <div className="flex space-x-2 ml-4">
                      {!entry.approved ? (
                        <button
                          onClick={() => handleApprove(entry.id, true)}
                          className="p-2 text-green-600 hover:bg-green-100 dark:hover:bg-green-900 rounded"
                          title="Approve"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => handleApprove(entry.id, false)}
                          className="p-2 text-yellow-600 hover:bg-yellow-100 dark:hover:bg-yellow-900 rounded"
                          title="Unapprove"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(entry.id)}
                        className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                {filter === 'pending' ? 'No pending entries' :
                  filter === 'approved' ? 'No approved entries' : 'No entries found'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
