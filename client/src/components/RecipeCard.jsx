import { Link } from 'react-router-dom'

function RecipeCard({ recipe }) {
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
      {recipe.image_url && (
        <img
          src={recipe.image_url}
          alt={recipe.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-4">
        <h3 className="font-semibold text-lg">
          <Link to={`/recipes/${recipe.id}`} className="hover:text-orange-500">
            {recipe.title}
          </Link>
        </h3>
        <p className="text-gray-500 text-sm mt-1 line-clamp-2">{recipe.description}</p>
        <p className="text-xs text-gray-400 mt-2">by {recipe.author}</p>
        <div className="flex flex-wrap gap-1 mt-3">
          {recipe.tags.map(tag => (
            <span key={tag.id} className="bg-orange-50 text-orange-600 text-xs px-2 py-0.5 rounded-full">
              {tag.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RecipeCard
