from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, Review, Recipe

reviews_bp = Blueprint('reviews', __name__)


@reviews_bp.route('/recipes/<int:recipe_id>/reviews', methods=['GET'])
def get_reviews(recipe_id):
    Recipe.query.get_or_404(recipe_id)
    reviews = Review.query.filter_by(recipe_id=recipe_id).order_by(Review.created_at.desc()).all()
    return jsonify([r.to_dict() for r in reviews])


@reviews_bp.route('/recipes/<int:recipe_id>/reviews', methods=['POST'])
@jwt_required()
def add_review(recipe_id):
    user_id = int(get_jwt_identity())
    Recipe.query.get_or_404(recipe_id)
    data = request.get_json()

    rating = data.get('rating')
    if not rating or not (1 <= int(rating) <= 5):
        return jsonify({'error': 'Rating must be between 1 and 5'}), 400

    review = Review(
        rating=int(rating),
        comment=data.get('comment', ''),
        user_id=user_id,
        recipe_id=recipe_id
    )
    db.session.add(review)
    db.session.commit()
    return jsonify(review.to_dict()), 201


@reviews_bp.route('/reviews/<int:review_id>', methods=['DELETE'])
@jwt_required()
def delete_review(review_id):
    user_id = int(get_jwt_identity())
    review = Review.query.get_or_404(review_id)

    if review.user_id != user_id:
        return jsonify({'error': 'Not authorized'}), 403

    db.session.delete(review)
    db.session.commit()
    return jsonify({'message': 'Review deleted'})
