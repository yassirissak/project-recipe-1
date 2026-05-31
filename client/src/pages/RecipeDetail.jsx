import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

function RecipeDetail() {
  const { id } = useParams()
  const [recipe, setRecipe] = useState(null)
  const [reviews, setReviews] = useState([])
  const [isFavorited, setIsFavorited] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    api.get(`/recipes/${id}`).then(res => setRecipe(res.data))
    api.get(`/recipes/${id}/reviews`).then(res => setReviews(res.data))
  }, [id])

  useEffect(() => {
    if (user) {
      api.get('/favorites/').then(res => {
        setIsFavorited(res.data.some(r => r.id === parseInt(id)))
      })
    }
  }, [id, user])

  async function toggleFavorite() {
    if (isFavorited) {
      await api.delete(`/favorites/${id}`)
      setIsFavorited(false)
    } else {
      await api.post(`/favorites/${id}`)
      setIsFavorited(true)
    }
  }

  async function handleDelete() {
    if (!window.confirm('Delete this recipe?')) return
    await api.delete(`/recipes/${id}`)
    navigate('/dashboard')
  }

  if (!recipe) return <p className="text-gray-500">Loading...</p>

  const isOwner = user && user.id === recipe.user_id
  const avgRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null

  return (
    <div className="max-w-2xl mx-auto">
      {recipe.image_url && (
        <img src={recipe.image_url} alt={recipe.title} className="w-full h-64 object-cover rounded-lg mb-6" />
      )}

      <h1 className="text-3xl font-bold mb-2">{recipe.title}</h1>
      <p className="text-gray-500 text-sm mb-1">by {recipe.author}</p>
      {avgRating && <p className="text-sm text-orange-500 mb-3">★ {avgRating} ({reviews.length} reviews)</p>}

      <div className="flex flex-wrap gap-1 mb-4">
        {recipe.tags.map(tag => (
          <span key={tag.id} className="bg-orange-50 text-orange-600 text-xs px-2 py-0.5 rounded-full">
            {tag.name}
          </span>
        ))}
      </div>

      <p className="text-gray-700 mb-6">{recipe.description}</p>

      <h2 className="text-xl font-semibold mb-2">Ingredients</h2>
      <pre className="bg-gray-50 rounded p-4 text-sm whitespace-pre-wrap mb-6">{recipe.ingredients}</pre>

      <h2 className="text-xl font-semibold mb-2">Instructions</h2>
      <pre className="bg-gray-50 rounded p-4 text-sm whitespace-pre-wrap mb-6">{recipe.instructions}</pre>

      <div className="flex gap-3 mb-8">
        {user && (
          <button
            onClick={toggleFavorite}
            className={`px-4 py-2 rounded text-sm border ${
              isFavorited ? 'bg-orange-500 text-white border-orange-500' : 'border-gray-300 text-gray-600 hover:border-orange-400'
            }`}
          >
            {isFavorited ? '♥ Favorited' : '♡ Favorite'}
          </button>
        )}
        {user && (
          <Link
            to={`/recipes/${id}/review`}
            className="px-4 py-2 rounded text-sm border border-gray-300 text-gray-600 hover:border-orange-400"
          >
            Leave a Review
          </Link>
        )}
        {isOwner && (
          <>
            <Link
              to={`/recipes/${id}/edit`}
              className="px-4 py-2 rounded text-sm border border-gray-300 text-gray-600 hover:border-orange-400"
            >
              Edit
            </Link>
            <button
              onClick={handleDelete}
              className="px-4 py-2 rounded text-sm border border-red-200 text-red-500 hover:bg-red-50"
            >
              Delete
            </button>
          </>
        )}
      </div>

      <h2 className="text-xl font-semibold mb-4">Reviews ({reviews.length})</h2>
      {reviews.length === 0 && <p className="text-gray-400 text-sm">No reviews yet.</p>}
      <div className="space-y-4">
        {reviews.map(review => (
          <div key={review.id} className="border border-gray-100 rounded p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="font-medium text-sm">{review.reviewer}</span>
              <span className="text-orange-500 text-sm">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
            </div>
            <p className="text-gray-600 text-sm">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RecipeDetail
