import { useState, useEffect } from 'react'
import RecipeCard from '../components/RecipeCard'
import api from '../services/api'

function Home() {
  const [recipes, setRecipes] = useState([])
  const [tags, setTags] = useState([])
  const [selectedTag, setSelectedTag] = useState('')

  useEffect(() => {
    api.get('/recipes/').then(res => setRecipes(res.data))
  }, [])

  useEffect(() => {
    if (selectedTag) {
      api.get('/recipes/', { params: { tag: selectedTag } }).then(res => setRecipes(res.data))
    } else {
      api.get('/recipes/').then(res => setRecipes(res.data))
    }
  }, [selectedTag])

  useEffect(() => {
    api.get('/recipes/').then(res => {
      const allTags = []
      res.data.forEach(recipe => {
        recipe.tags.forEach(tag => {
          if (!allTags.find(t => t.id === tag.id)) allTags.push(tag)
        })
      })
      setTags(allTags)
    })
  }, [])

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">All Recipes</h1>

      <div className="flex gap-2 flex-wrap mb-8">
        <button
          onClick={() => setSelectedTag('')}
          className={`px-3 py-1 rounded-full text-sm border ${
            selectedTag === '' ? 'bg-orange-500 text-white border-orange-500' : 'border-gray-300 text-gray-600 hover:border-orange-400'
          }`}
        >
          All
        </button>
        {tags.map(tag => (
          <button
            key={tag.id}
            onClick={() => setSelectedTag(tag.name)}
            className={`px-3 py-1 rounded-full text-sm border ${
              selectedTag === tag.name ? 'bg-orange-500 text-white border-orange-500' : 'border-gray-300 text-gray-600 hover:border-orange-400'
            }`}
          >
            {tag.name}
          </button>
        ))}
      </div>

      {recipes.length === 0 ? (
        <p className="text-gray-500">No recipes found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Home
