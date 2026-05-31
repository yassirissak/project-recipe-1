from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, Favorite, Recipe

favorites_bp = Blueprint('favorites', __name__)


@favorites_bp.route('/', methods=['GET'])
@jwt_required()
def get_favorites():
    user_id = int(get_jwt_identity())
    favs = Favorite.query.filter_by(user_id=user_id).all()
    recipe_ids = [f.recipe_id for f in favs]
    recipes = Recipe.query.filter(Recipe.id.in_(recipe_ids)).all()
    return jsonify([r.to_dict() for r in recipes])


@favorites_bp.route('/<int:recipe_id>', methods=['POST'])
@jwt_required()
def add_favorite(recipe_id):
    user_id = int(get_jwt_identity())
    Recipe.query.get_or_404(recipe_id)

    existing = Favorite.query.filter_by(user_id=user_id, recipe_id=recipe_id).first()
    if not existing:
        fav = Favorite(user_id=user_id, recipe_id=recipe_id)
        db.session.add(fav)
        db.session.commit()
    return jsonify({'message': 'Added to favorites'})


@favorites_bp.route('/<int:recipe_id>', methods=['DELETE'])
@jwt_required()
def remove_favorite(recipe_id):
    user_id = int(get_jwt_identity())
    fav = Favorite.query.filter_by(user_id=user_id, recipe_id=recipe_id).first()
    if fav:
        db.session.delete(fav)
        db.session.commit()
    return jsonify({'message': 'Removed from favorites'})
