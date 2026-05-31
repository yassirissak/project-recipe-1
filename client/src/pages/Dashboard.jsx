import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import RecipeCard from '../components/RecipeCard'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

function Dashboard() {
  const [myRecipes, setMyRecipes] = useState([])
  const [favorites, setFavorites] = useState([])
  const [tab, setTab] = useState('mine')
  const { user } = useAuth()

  useEffect(() => {
    api.get('/recipes/').then(res => {
      setMyRecipes(res.data.filter(r => r.user_id === user.id))
    })
    api.get('/favorites/').then(res => setFavorites(res.data))
  }, [user])

  async function handleDelete(id) {
    if (!window.confirm('Delete this recipe?')) return
    await api.delete(`/recipes/${id}`)
    setMyRecipes(myRecipes.filter(r => r.id !== id))
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

      <div className="flex gap-2 mb-6 border-b border-gray-200">
        <button
          onClick={() => setTab('mine')}
          className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${
            tab === 'mine' ? 'border-orange-500 text-orange-500' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          My Recipes ({myRecipes.length})
        </button>
        <button
          onClick={() => setTab('favorites')}
          className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${
            tab === 'favorites' ? 'border-orange-500 text-orange-500' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Favorites ({favorites.length})
        </button>
      </div>

      {tab === 'mine' && (
        <div>
          <Link
            to="/recipes/new"
            className="inline-block mb-4 bg-orange-500 text-white text-sm px-4 py-2 rounded hover:bg-orange-600"
          >
            + Add New Recipe
          </Link>
          {myRecipes.length === 0 ? (
            <p className="text-gray-400 text-sm">You haven't added any recipes yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {myRecipes.map(recipe => (
                <div key={recipe.id} className="relative">
                  <RecipeCard recipe={recipe} />
                  <div className="flex gap-2 mt-2">
                    <Link
                      to={`/recipes/${recipe.id}/edit`}
                      className="text-xs border border-gray-300 px-3 py-1 rounded hover:border-orange-400 text-gray-600"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(recipe.id)}
                      className="text-xs border border-red-200 px-3 py-1 rounded text-red-500 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'favorites' && (
        <div>
          {favorites.length === 0 ? (
            <p className="text-gray-400 text-sm">No favorites yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites.map(recipe => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Dashboard
