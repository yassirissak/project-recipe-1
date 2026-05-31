from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, Recipe, Tag

recipes_bp = Blueprint('recipes', __name__)


@recipes_bp.route('/', methods=['GET'])
def get_recipes():
    tag_name = request.args.get('tag')
    if tag_name:
        tag = Tag.query.filter_by(name=tag_name).first()
        recipes = tag.recipes if tag else []
    else:
        recipes = Recipe.query.order_by(Recipe.created_at.desc()).all()
    return jsonify([r.to_dict() for r in recipes])


@recipes_bp.route('/<int:recipe_id>', methods=['GET'])
def get_recipe(recipe_id):
    recipe = Recipe.query.get_or_404(recipe_id)
    return jsonify(recipe.to_dict())


@recipes_bp.route('/', methods=['POST'])
@jwt_required()
def create_recipe():
    user_id = int(get_jwt_identity())
    data = request.get_json()

    recipe = Recipe(
        title=data['title'],
        description=data.get('description', ''),
        ingredients=data['ingredients'],
        instructions=data['instructions'],
        image_url=data.get('image_url', ''),
        user_id=user_id
    )

    for name in data.get('tags', []):
        tag = Tag.query.filter_by(name=name).first()
        if not tag:
            tag = Tag(name=name)
            db.session.add(tag)
        recipe.tags.append(tag)

    db.session.add(recipe)
    db.session.commit()
    return jsonify(recipe.to_dict()), 201


@recipes_bp.route('/<int:recipe_id>', methods=['PATCH'])
@jwt_required()
def update_recipe(recipe_id):
    user_id = int(get_jwt_identity())
    recipe = Recipe.query.get_or_404(recipe_id)

    if recipe.user_id != user_id:
        return jsonify({'error': 'Not authorized'}), 403

    data = request.get_json()
    recipe.title = data.get('title', recipe.title)
    recipe.description = data.get('description', recipe.description)
    recipe.ingredients = data.get('ingredients', recipe.ingredients)
    recipe.instructions = data.get('instructions', recipe.instructions)
    recipe.image_url = data.get('image_url', recipe.image_url)

    if 'tags' in data:
        recipe.tags = []
        for name in data['tags']:
            tag = Tag.query.filter_by(name=name).first()
            if not tag:
                tag = Tag(name=name)
                db.session.add(tag)
            recipe.tags.append(tag)

    db.session.commit()
    return jsonify(recipe.to_dict())


@recipes_bp.route('/<int:recipe_id>', methods=['DELETE'])
@jwt_required()
def delete_recipe(recipe_id):
    user_id = int(get_jwt_identity())
    recipe = Recipe.query.get_or_404(recipe_id)

    if recipe.user_id != user_id:
        return jsonify({'error': 'Not authorized'}), 403

    db.session.delete(recipe)
    db.session.commit()
    return jsonify({'message': 'Recipe deleted'})
