import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <Link to="/" className="text-xl font-bold text-orange-500">
        RecipeShare
      </Link>
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="text-sm text-gray-600">Hi, {user.username}</span>
            <Link to="/dashboard" className="text-sm text-gray-700 hover:text-orange-500">
              Dashboard
            </Link>
            <Link
              to="/recipes/new"
              className="bg-orange-500 text-white text-sm px-3 py-1.5 rounded hover:bg-orange-600"
            >
              + New Recipe
            </Link>
            <button
              onClick={handleLogout}
              className="text-sm text-gray-500 hover:text-red-500"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="bg-orange-500 text-white text-sm px-3 py-1.5 rounded hover:bg-orange-600"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  )
}

export default Navbar
