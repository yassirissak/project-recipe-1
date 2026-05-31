from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

from .user import User
from .recipe import Recipe
from .review import Review
from .tag import Tag
from .favorite import Favorite
