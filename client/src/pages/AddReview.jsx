import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'

function AddReview() {
  const { id } = useParams()
  const [form, setForm] = useState({ rating: '5', comment: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api.post(`/recipes/${id}/reviews`, {
        rating: parseInt(form.rating),
        comment: form.comment
      })
      navigate(`/recipes/${id}`)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit review')
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-8">
      <h2 className="text-2xl font-bold mb-6">Leave a Review</h2>

      {error && (
        <div className="bg-red-50 text-red-600 text-sm px-4 py-2 rounded mb-4">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
          <select
            name="rating"
            value={form.rating}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-400"
          >
            <option value="5">★★★★★ (5 — Excellent)</option>
            <option value="4">★★★★☆ (4 — Good)</option>
            <option value="3">★★★☆☆ (3 — OK)</option>
            <option value="2">★★☆☆☆ (2 — Poor)</option>
            <option value="1">★☆☆☆☆ (1 — Terrible)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
          <textarea
            name="comment"
            value={form.comment}
            onChange={handleChange}
            rows={4}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-400"
            placeholder="Share your experience..."
          />
        </div>
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 disabled:opacity-50 text-sm font-medium"
          >
            {loading ? 'Submitting...' : 'Submit Review'}
          </button>
          <button
            type="button"
            onClick={() => navigate(`/recipes/${id}`)}
            className="border border-gray-300 px-6 py-2 rounded text-sm text-gray-600 hover:border-gray-400"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddReview
